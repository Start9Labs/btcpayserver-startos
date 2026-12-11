import { backup, T, utils } from '@start9labs/start-sdk'
import { sdk } from './sdk'
import { PG_MOUNT } from './utils'

const PGDATA = `${PG_MOUNT}/18/docker`
// `<database>-db.dump` is the SDK's `withPgDump` naming, so earlier backups still restore.
const DATABASES = ['btcpayserver', 'nbxplorer']
const dumpPath = (db: string) => `/backup-target/${db}-db.dump`
const tmpPath = (db: string) => `/tmp/${db}-db.dump`
const PG_LOG = '/tmp/postgres.log'

type Run = (cmd: string[], user?: 'root' | 'postgres') => Promise<unknown>

// pg_dump's writes are dropped on the backup target's FUSE mount, so every dump
// is staged in the subcontainer's /tmp and moved across with `cp`.
const withPostgres = (
  effects: T.Effects,
  name: string,
  init: boolean,
  body: (run: Run, exists: (path: string) => Promise<boolean>) => Promise<void>,
) =>
  sdk.SubContainer.withTemp(
    effects,
    { imageId: 'postgres' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.db,
      subpath: null,
      mountpoint: PG_MOUNT,
      readonly: false,
    }),
    name,
    async (sub) => {
      const run: Run = (cmd, user = 'postgres') =>
        sub.execFail(cmd, { user, timeout: null })
      await backup.mountBackupTarget(sub.rootfs)
      await run(['mkdir', '-p', '/var/run/postgresql'], 'root')
      await run(['chown', 'postgres:postgres', '/var/run/postgresql'], 'root')
      if (init) {
        await run(['chown', '-R', 'postgres:postgres', PG_MOUNT], 'root')
        await run(['initdb', '-D', PGDATA, '-U', 'postgres'])
      }
      await run(['rm', '-f', `${PGDATA}/postmaster.pid`])
      try {
        await run([
          'pg_ctl',
          'start',
          '-w',
          // The server must not inherit exec's output stream, or exec never returns.
          '-l',
          PG_LOG,
          '-t',
          '60',
          '-D',
          PGDATA,
          '-o',
          '-c listen_addresses=',
        ])
      } catch (e) {
        const error = utils.asError(e)
        const tail = await sub
          .execFail(['tail', '-n', '20', PG_LOG], { user: 'postgres' })
          .then(
            ({ stdout }) => String(stdout).trim(),
            () => '',
          )
        if (tail) error.message += `\n${tail}`
        throw error
      }
      await body(
        run,
        async (path) => (await sub.exec(['test', '-f', path])).exitCode === 0,
      )
      await run(['pg_ctl', 'stop', '-w', '-t', '60', '-D', PGDATA])
    },
  )

export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.withOptions()
    .addVolume('main')
    .addVolume('btcpayserver')
    .setPreBackup((effects) =>
      withPostgres(effects, 'pg-dump', false, async (run) => {
        for (const db of DATABASES) {
          await run(['touch', tmpPath(db)], 'root')
          await run(['chown', 'postgres:postgres', tmpPath(db)], 'root')
          await run(['pg_dump', '-U', 'postgres', '-Fc', '-f', tmpPath(db), db])
          await run(['cp', tmpPath(db), dumpPath(db)], 'root')
        }
      }),
    )
    .setPostRestore((effects) =>
      withPostgres(effects, 'pg-restore', true, async (run, exists) => {
        for (const db of DATABASES) {
          if (!(await exists(dumpPath(db)))) continue
          await run(['cp', dumpPath(db), tmpPath(db)], 'root')
          await run(['chown', 'postgres:postgres', tmpPath(db)], 'root')
          await run(['createdb', '-U', 'postgres', db])
          await run([
            'pg_restore',
            '-U',
            'postgres',
            '-d',
            db,
            '--no-owner',
            '--no-privileges',
            tmpPath(db),
          ])
        }
      }),
    ),
)
