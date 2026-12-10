import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.0:0',
  releaseNotes: {
    en_US: `Updated BTCPay Server to 2.5.0, a large security release that closes 181 reported vulnerabilities.

**Changes that need your attention**

- On-chain invoices now settle only after at least one confirmation, including in stores that accepted unconfirmed payments.
- Checkout pages no longer ship with non-English translations. If your customers use another language, download its language pack under Server Settings > Translations, and update packs you already installed.
- The checkout language selector is gone: set the storefront language in each store's settings.
- Payjoin is no longer supported.
- A store email server on your private network now needs to be listed in the Configure Private Destinations action.

**Features**

- Per-account and per-storefront language settings
- API keys with expiry dates and path or method restrictions
- Configurable expiry for public invoice and receipt links

**Fixes**

- Duplicate Lightning payouts and duplicate refunds prevented
- Fee estimates keep updating after a connection drop
- Many report, Point of Sale, subscription and wallet fixes

[Full release notes](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.0)`,
    es_ES: `Actualizado BTCPay Server a 2.5.0, una gran versión de seguridad que corrige 181 vulnerabilidades reportadas.

**Cambios que requieren tu atención**

- Las facturas on-chain ahora se liquidan solo tras al menos una confirmación, incluso en tiendas que aceptaban pagos sin confirmar.
- Las páginas de pago ya no incluyen traducciones distintas del inglés. Si tus clientes usan otro idioma, descarga su paquete en Configuración del servidor > Traducciones y actualiza los paquetes que ya tengas instalados.
- El selector de idioma del pago desaparece: configura el idioma de la tienda en los ajustes de cada tienda.
- Payjoin ya no es compatible.
- Un servidor de correo de tienda en tu red privada ahora debe figurar en la acción Configurar destinos privados.

**Novedades**

- Preferencias de idioma por cuenta y por tienda
- Claves API con fecha de caducidad y restricciones por ruta o método
- Caducidad configurable de los enlaces públicos de facturas y recibos

**Correcciones**

- Se evitan pagos Lightning y reembolsos duplicados
- Las estimaciones de comisiones siguen actualizándose tras una caída de conexión
- Numerosas correcciones en informes, Punto de venta, suscripciones y monedero

[Notas completas](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.0)`,
    de_DE: `BTCPay Server auf 2.5.0 aktualisiert, ein umfangreiches Sicherheitsupdate, das 181 gemeldete Schwachstellen behebt.

**Änderungen, die Ihre Aufmerksamkeit erfordern**

- On-Chain-Rechnungen gelten erst nach mindestens einer Bestätigung als beglichen, auch in Shops, die unbestätigte Zahlungen akzeptiert haben.
- Bezahlseiten enthalten keine nicht-englischen Übersetzungen mehr. Wenn Ihre Kunden eine andere Sprache nutzen, laden Sie das Sprachpaket unter Servereinstellungen > Übersetzungen herunter und aktualisieren Sie bereits installierte Pakete.
- Die Sprachauswahl auf der Bezahlseite entfällt: Legen Sie die Shop-Sprache in den Einstellungen jedes Shops fest.
- Payjoin wird nicht mehr unterstützt.
- Ein Shop-Mailserver in Ihrem privaten Netzwerk muss jetzt in der Aktion „Private Ziele konfigurieren“ eingetragen sein.

**Neuerungen**

- Spracheinstellungen pro Konto und pro Shop
- API-Schlüssel mit Ablaufdatum und Einschränkung nach Pfad oder Methode
- Einstellbare Gültigkeit öffentlicher Rechnungs- und Belegslinks

**Fehlerbehebungen**

- Doppelte Lightning-Auszahlungen und doppelte Erstattungen werden verhindert
- Gebührenschätzungen aktualisieren sich nach einem Verbindungsabbruch weiter
- Zahlreiche Korrekturen an Berichten, Point of Sale, Abonnements und Wallet

[Vollständige Versionshinweise](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.0)`,
    pl_PL: `Zaktualizowano BTCPay Server do 2.5.0 — dużego wydania bezpieczeństwa, które usuwa 181 zgłoszonych podatności.

**Zmiany wymagające uwagi**

- Faktury on-chain są rozliczane dopiero po co najmniej jednym potwierdzeniu, także w sklepach, które przyjmowały niepotwierdzone płatności.
- Strony płatności nie zawierają już tłumaczeń innych niż angielskie. Jeśli klienci używają innego języka, pobierz jego pakiet w Ustawienia serwera > Tłumaczenia i zaktualizuj już zainstalowane pakiety.
- Wybór języka na stronie płatności został usunięty: ustaw język sklepu w ustawieniach każdego sklepu.
- Payjoin nie jest już obsługiwany.
- Serwer poczty sklepu w Twojej sieci prywatnej musi teraz znaleźć się w akcji „Konfiguruj prywatne adresy docelowe”.

**Nowości**

- Ustawienia języka dla konta i dla sklepu
- Klucze API z datą wygaśnięcia i ograniczeniem do ścieżki lub metody
- Konfigurowalny czas ważności publicznych linków do faktur i potwierdzeń

**Poprawki**

- Zapobieganie podwójnym wypłatom Lightning i podwójnym zwrotom
- Szacunki opłat aktualizują się dalej po zerwaniu połączenia
- Liczne poprawki raportów, Point of Sale, subskrypcji i portfela

[Pełne informacje o wydaniu](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.0)`,
    fr_FR: `Mise à jour de BTCPay Server vers 2.5.0, une importante version de sécurité qui corrige 181 vulnérabilités signalées.

**Changements à prendre en compte**

- Les factures on-chain ne sont réglées qu'après au moins une confirmation, y compris dans les boutiques qui acceptaient les paiements non confirmés.
- Les pages de paiement ne contiennent plus de traductions autres que l'anglais. Si vos clients utilisent une autre langue, téléchargez son pack dans Paramètres du serveur > Traductions et mettez à jour les packs déjà installés.
- Le sélecteur de langue de la page de paiement disparaît : réglez la langue de la boutique dans les paramètres de chaque boutique.
- Payjoin n'est plus pris en charge.
- Un serveur de messagerie de boutique sur votre réseau privé doit désormais figurer dans l'action « Configurer les destinations privées ».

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
