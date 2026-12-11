import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.0:1',
  releaseNotes: {
    en_US: `Restores Lightning payments for stores that use the server's LND node. Stores can also connect over HTTPS to other services on this server, such as a webhook or Lightning node allowed in Configure Private Destinations. If you are updating from before 2.5.0, read the [2.5.0 upgrade notes](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0) first.`,
    es_ES: `Restablece los pagos Lightning en las tiendas que usan el nodo LND del servidor. Las tiendas también pueden conectarse por HTTPS a otros servicios de este servidor, como un webhook o un nodo Lightning permitido en Configurar destinos privados. Si actualizas desde una versión anterior a 2.5.0, lee primero las [notas de actualización a 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).`,
    de_DE: `Stellt Lightning-Zahlungen für Shops wieder her, die den LND-Knoten des Servers nutzen. Shops können sich außerdem per HTTPS mit anderen Diensten auf diesem Server verbinden, etwa mit einem Webhook oder einem Lightning-Knoten, den Sie in „Private Ziele konfigurieren“ erlaubt haben. Wenn Sie von einer Version vor 2.5.0 aktualisieren, lesen Sie zuerst die [Hinweise zum Update auf 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).`,
    pl_PL: `Przywraca płatności Lightning w sklepach korzystających z węzła LND serwera. Sklepy mogą też łączyć się przez HTTPS z innymi usługami na tym serwerze, na przykład z webhookiem lub węzłem Lightning dozwolonym w akcji „Konfiguruj prywatne adresy docelowe”. Jeśli aktualizujesz z wersji starszej niż 2.5.0, najpierw przeczytaj [uwagi dotyczące aktualizacji do 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).`,
    fr_FR: `Rétablit les paiements Lightning pour les boutiques qui utilisent le nœud LND du serveur. Les boutiques peuvent aussi se connecter en HTTPS à d’autres services de ce serveur, comme un webhook ou un nœud Lightning autorisé dans « Configurer les destinations privées ». Si vous mettez à jour une version antérieure à 2.5.0, lisez d’abord les [notes de mise à jour vers 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
