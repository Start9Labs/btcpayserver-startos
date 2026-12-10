import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.0:0',
  releaseNotes: {
    en_US: `Updated BTCPay Server to 2.5.0, a security release that closes 181 advisory reports.

**Changes that need your attention**

- If your database is still on BTCPay Server 1.x, update to [2.0.7.1](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.0.7.1) on StartOS 0.3.5 or [2.4.7:6](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.4.7_6) on StartOS 0.4 first. Start that release and confirm your existing stores are visible before updating to 2.5.0. Do not uninstall between updates.
- Amazon S3, Azure Blob Storage, and Google Cloud Storage uploads are no longer supported. Before updating, copy those files into BTCPay's local storage (\`/datadir/LocalStorage\`), keeping their stored filenames.
- On-chain invoices now settle only after at least one confirmation, including in stores that accepted unconfirmed payments.
- Checkout pages no longer ship with non-English translations. If your customers use another language, download its language pack under Server Settings > Translations, and update packs you already installed.
- The checkout language selector is gone: set the storefront language in each store's settings.
- Payjoin is no longer supported.
- If a store uses its own private SMTP relay, allow that relay in Configure Private Destinations.

**Features**

- Per-account and per-storefront language settings
- API keys with expiry dates and path or method restrictions
- Configurable expiry for public invoice and receipt links

**Fixes**

- Duplicate Lightning payouts and duplicate refunds prevented
- Fee estimates keep updating after a connection drop
- Many report, Point of Sale, subscription and wallet fixes

[Full release notes](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.0)`,
    es_ES: `Actualizado BTCPay Server a 2.5.0, una versión que aborda 181 informes de seguridad.

**Cambios que requieren tu atención**

- Si tu base de datos sigue en BTCPay Server 1.x, actualiza primero a [2.0.7.1](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.0.7.1) en StartOS 0.3.5 o a [2.4.7:6](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.4.7_6) en StartOS 0.4. Inicia esa versión y comprueba que se vean tus tiendas antes de actualizar a 2.5.0. No desinstales el servicio entre actualizaciones.
- Ya no se admiten archivos en Amazon S3, Azure Blob Storage ni Google Cloud Storage. Antes de actualizar, copia esos archivos al almacenamiento local de BTCPay (\`/datadir/LocalStorage\`), conservando los nombres con los que se guardaron.
- Las facturas on-chain ahora se liquidan solo tras al menos una confirmación, incluso en tiendas que aceptaban pagos sin confirmar.
- Las páginas de pago ya no incluyen traducciones distintas del inglés. Si tus clientes usan otro idioma, descarga su paquete en Configuración del servidor > Traducciones y actualiza los paquetes que ya tengas instalados.
- El selector de idioma del pago desaparece: configura el idioma de la tienda en los ajustes de cada tienda.
- Payjoin ya no es compatible.
- Si una tienda usa su propio servidor SMTP privado, permítelo en Configurar destinos privados.

**Novedades**

- Preferencias de idioma por cuenta y por tienda
- Claves API con fecha de caducidad y restricciones por ruta o método
- Caducidad configurable de los enlaces públicos de facturas y recibos

**Correcciones**

- Se evitan pagos Lightning y reembolsos duplicados
- Las estimaciones de comisiones siguen actualizándose tras una caída de conexión
- Numerosas correcciones en informes, Punto de venta, suscripciones y monedero

[Notas completas](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.0)`,
    de_DE: `BTCPay Server auf 2.5.0 aktualisiert. Dieses Sicherheitsupdate schließt 181 Sicherheitsmeldungen ab.

**Änderungen, die Ihre Aufmerksamkeit erfordern**

- Wenn Ihre Datenbank noch von BTCPay Server 1.x stammt, aktualisieren Sie zuerst auf [2.0.7.1](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.0.7.1) unter StartOS 0.3.5 oder [2.4.7:6](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.4.7_6) unter StartOS 0.4. Starten Sie diese Version und prüfen Sie, ob Ihre Shops angezeigt werden, bevor Sie auf 2.5.0 aktualisieren. Deinstallieren Sie den Dienst zwischen den Updates nicht.
- Amazon S3, Azure Blob Storage und Google Cloud Storage werden für Uploads nicht mehr unterstützt. Kopieren Sie diese Dateien vor dem Update in den lokalen Speicher von BTCPay (\`/datadir/LocalStorage\`) und behalten Sie die gespeicherten Dateinamen bei.
- On-Chain-Rechnungen gelten erst nach mindestens einer Bestätigung als beglichen, auch in Shops, die unbestätigte Zahlungen akzeptiert haben.
- Bezahlseiten enthalten keine nicht-englischen Übersetzungen mehr. Wenn Ihre Kunden eine andere Sprache nutzen, laden Sie das Sprachpaket unter Servereinstellungen > Übersetzungen herunter und aktualisieren Sie bereits installierte Pakete.
- Die Sprachauswahl auf der Bezahlseite entfällt: Legen Sie die Shop-Sprache in den Einstellungen jedes Shops fest.
- Payjoin wird nicht mehr unterstützt.
- Wenn ein Shop ein eigenes privates SMTP-Relay verwendet, erlauben Sie es in der Aktion „Private Ziele konfigurieren“.

**Neuerungen**

- Spracheinstellungen pro Konto und pro Shop
- API-Schlüssel mit Ablaufdatum und Einschränkung nach Pfad oder Methode
- Einstellbare Gültigkeit öffentlicher Rechnungs- und Belegslinks

**Fehlerbehebungen**

- Doppelte Lightning-Auszahlungen und doppelte Erstattungen werden verhindert
- Gebührenschätzungen aktualisieren sich nach einem Verbindungsabbruch weiter
- Zahlreiche Korrekturen an Berichten, Point of Sale, Abonnements und Wallet

[Vollständige Versionshinweise](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.0)`,
    pl_PL: `Zaktualizowano BTCPay Server do 2.5.0 — wydania, które zamyka 181 zgłoszeń dotyczących bezpieczeństwa.

**Zmiany wymagające uwagi**

- Jeśli Twoja baza danych nadal pochodzi z BTCPay Server 1.x, najpierw zaktualizuj do [2.0.7.1](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.0.7.1) na StartOS 0.3.5 lub do [2.4.7:6](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.4.7_6) na StartOS 0.4. Uruchom tę wersję i sprawdź, czy sklepy są widoczne, zanim zaktualizujesz do 2.5.0. Nie odinstalowuj usługi między aktualizacjami.
- Przesyłanie plików do Amazon S3, Azure Blob Storage i Google Cloud Storage nie jest już obsługiwane. Przed aktualizacją skopiuj te pliki do lokalnego magazynu BTCPay (\`/datadir/LocalStorage\`), zachowując zapisane nazwy plików.
- Faktury on-chain są rozliczane dopiero po co najmniej jednym potwierdzeniu, także w sklepach, które przyjmowały niepotwierdzone płatności.
- Strony płatności nie zawierają już tłumaczeń innych niż angielskie. Jeśli klienci używają innego języka, pobierz jego pakiet w Ustawienia serwera > Tłumaczenia i zaktualizuj już zainstalowane pakiety.
- Wybór języka na stronie płatności został usunięty: ustaw język sklepu w ustawieniach każdego sklepu.
- Payjoin nie jest już obsługiwany.
- Jeśli sklep korzysta z własnego prywatnego serwera SMTP, zezwól na połączenie z nim w akcji „Konfiguruj prywatne adresy docelowe”.

**Nowości**

- Ustawienia języka dla konta i dla sklepu
- Klucze API z datą wygaśnięcia i ograniczeniem do ścieżki lub metody
- Konfigurowalny czas ważności publicznych linków do faktur i potwierdzeń

**Poprawki**

- Zapobieganie podwójnym wypłatom Lightning i podwójnym zwrotom
- Szacunki opłat aktualizują się dalej po zerwaniu połączenia
- Liczne poprawki raportów, Point of Sale, subskrypcji i portfela

[Pełne informacje o wydaniu](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.0)`,
    fr_FR: `Mise à jour de BTCPay Server vers 2.5.0, une version qui clôt 181 signalements de sécurité.

**Changements à prendre en compte**

- Si votre base de données provient encore de BTCPay Server 1.x, installez d’abord la mise à jour [2.0.7.1](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.0.7.1) sous StartOS 0.3.5 ou [2.4.7:6](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.4.7_6) sous StartOS 0.4. Démarrez cette version et vérifiez que vos boutiques sont visibles avant la mise à jour vers 2.5.0. Ne désinstallez pas le service entre les mises à jour.
- Amazon S3, Azure Blob Storage et Google Cloud Storage ne sont plus pris en charge pour les fichiers téléversés. Avant la mise à jour, copiez ces fichiers dans le stockage local de BTCPay (\`/datadir/LocalStorage\`) en conservant leurs noms d’enregistrement.
- Les factures on-chain ne sont réglées qu'après au moins une confirmation, y compris dans les boutiques qui acceptaient les paiements non confirmés.
- Les pages de paiement ne contiennent plus de traductions autres que l'anglais. Si vos clients utilisent une autre langue, téléchargez son pack dans Paramètres du serveur > Traductions et mettez à jour les packs déjà installés.
- Le sélecteur de langue de la page de paiement disparaît : réglez la langue de la boutique dans les paramètres de chaque boutique.
- Payjoin n'est plus pris en charge.
- Si une boutique utilise son propre relais SMTP privé, autorisez-le dans l’action « Configurer les destinations privées ».

**Nouveautés**

- Préférences de langue par compte et par boutique
- Clés API avec date d'expiration et restriction par chemin ou méthode
- Durée de validité configurable des liens publics de factures et de reçus

**Corrections**

- Les paiements Lightning et remboursements en double sont évités
- Les estimations de frais continuent de se mettre à jour après une coupure de connexion
- De nombreuses corrections des rapports, du Point de vente, des abonnements et du portefeuille

[Notes de version complètes](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.0)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
