import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.0:1',
  releaseNotes: {
    en_US: `Restores Lightning payments for stores that use the server's LND node. If you are updating from before 2.5.0, read the [2.5.0 upgrade notes](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0) first.`,
    es_ES: `Restablece los pagos Lightning en las tiendas que usan el nodo LND del servidor. Si actualizas desde una versión anterior a 2.5.0, lee primero las [notas de actualización a 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).`,
    de_DE: `Stellt Lightning-Zahlungen für Shops wieder her, die den LND-Knoten des Servers nutzen. Wenn Sie von einer Version vor 2.5.0 aktualisieren, lesen Sie zuerst die [Hinweise zum Update auf 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).`,
    pl_PL: `Przywraca płatności Lightning w sklepach korzystających z węzła LND serwera. Jeśli aktualizujesz z wersji starszej niż 2.5.0, najpierw przeczytaj [uwagi dotyczące aktualizacji do 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).`,
    fr_FR: `Rétablit les paiements Lightning pour les boutiques qui utilisent le nœud LND du serveur. Si vous mettez à jour une version antérieure à 2.5.0, lisez d’abord les [notes de mise à jour vers 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
