import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.1:0',
  releaseNotes: {
    en_US: `Updated BTCPay Server to 2.5.1 and NBXplorer to 2.6.27.

**Changes to check**

- Running a report now also requires permission to view the data it contains.
- Pay Buttons and anonymous BitPay API requests no longer send payment notifications. Use a store webhook, or authenticate BitPay API requests, to receive them.

**Fixes and security**

- Sign-in by QR code now asks you to confirm the account, and a password change invalidates unused codes.
- Lightning invoice preimages stay hidden until the payment settles.
- Fractional on-chain fees round up to the next satoshi for payouts, fee bumps and wallet sends.
- Point of Sale staff can ring up consecutive sales without hitting the invoice rate limit.
- Fixes for exchange rates, payouts, Boltcards and API key path restrictions.

If you are updating from before 2.5.0, read the [2.5.0 upgrade notes](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0) first.

[Full release notes](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
    es_ES: `BTCPay Server actualizado a 2.5.1 y NBXplorer a 2.6.27.

**Cambios a revisar**

- Ejecutar un informe ahora también requiere permiso para ver los datos que contiene.
- Los botones de pago y las solicitudes anónimas a la API de BitPay ya no envían notificaciones de pago. Usa un webhook de la tienda, o autentica las solicitudes a la API de BitPay, para recibirlas.

**Correcciones y seguridad**

- El inicio de sesión con código QR ahora pide confirmar la cuenta, y un cambio de contraseña invalida los códigos no usados.
- Las preimágenes de facturas Lightning permanecen ocultas hasta que el pago se liquida.
- Las comisiones on-chain fraccionarias se redondean al siguiente satoshi en pagos, aumentos de comisión y envíos desde la billetera.
- El personal del punto de venta puede registrar ventas consecutivas sin alcanzar el límite de facturas.
- Correcciones en tipos de cambio, pagos, Boltcards y restricciones de ruta de las claves de API.

Si actualizas desde una versión anterior a 2.5.0, lee primero las [notas de actualización a 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).

[Notas completas](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
    de_DE: `BTCPay Server auf 2.5.1 und NBXplorer auf 2.6.27 aktualisiert.

**Zu prüfende Änderungen**

- Das Ausführen eines Berichts erfordert jetzt zusätzlich die Berechtigung, die enthaltenen Daten anzusehen.
- Zahlungsbuttons und anonyme BitPay-API-Anfragen senden keine Zahlungsbenachrichtigungen mehr. Verwenden Sie einen Shop-Webhook oder authentifizieren Sie BitPay-API-Anfragen, um sie zu erhalten.

**Fehlerbehebungen und Sicherheit**

- Die Anmeldung per QR-Code fragt jetzt nach einer Bestätigung des Kontos, und eine Passwortänderung macht unbenutzte Codes ungültig.
- Preimages von Lightning-Rechnungen bleiben verborgen, bis die Zahlung abgeschlossen ist.
- Gebrochene On-Chain-Gebühren werden bei Auszahlungen, Gebührenerhöhungen und Wallet-Sendungen auf den nächsten Satoshi aufgerundet.
- Kassenpersonal kann aufeinanderfolgende Verkäufe erfassen, ohne das Rechnungslimit zu erreichen.
- Fehlerbehebungen bei Wechselkursen, Auszahlungen, Boltcards und Pfadbeschränkungen von API-Schlüsseln.

Wenn Sie von einer Version vor 2.5.0 aktualisieren, lesen Sie zuerst die [Hinweise zum Update auf 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).

[Vollständige Versionshinweise](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
    pl_PL: `Zaktualizowano BTCPay Server do 2.5.1 i NBXplorer do 2.6.27.

**Zmiany do sprawdzenia**

- Uruchomienie raportu wymaga teraz także uprawnienia do wyświetlania zawartych w nim danych.
- Przyciski płatności i anonimowe żądania API BitPay nie wysyłają już powiadomień o płatnościach. Aby je otrzymywać, użyj webhooka sklepu lub uwierzytelniaj żądania API BitPay.

**Poprawki i bezpieczeństwo**

- Logowanie kodem QR prosi teraz o potwierdzenie konta, a zmiana hasła unieważnia nieużyte kody.
- Preimage faktur Lightning pozostają ukryte do czasu rozliczenia płatności.
- Ułamkowe opłaty on-chain są zaokrąglane w górę do pełnego satoshi przy wypłatach, podbijaniu opłat i wysyłkach z portfela.
- Obsługa punktu sprzedaży może rejestrować kolejne sprzedaże bez osiągania limitu faktur.
- Poprawki kursów wymiany, wypłat, Boltcards i ograniczeń ścieżek kluczy API.

Jeśli aktualizujesz z wersji starszej niż 2.5.0, najpierw przeczytaj [uwagi dotyczące aktualizacji do 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).

[Pełne informacje o wydaniu](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
    fr_FR: `BTCPay Server mis à jour vers 2.5.1 et NBXplorer vers 2.6.27.

**Changements à vérifier**

- L’exécution d’un rapport exige désormais aussi l’autorisation de voir les données qu’il contient.
- Les boutons de paiement et les requêtes anonymes à l’API BitPay n’envoient plus de notifications de paiement. Utilisez un webhook de boutique, ou authentifiez les requêtes à l’API BitPay, pour les recevoir.

**Corrections et sécurité**

- La connexion par code QR demande désormais de confirmer le compte, et un changement de mot de passe invalide les codes inutilisés.
- Les préimages des factures Lightning restent masquées jusqu’au règlement du paiement.
- Les frais on-chain fractionnaires sont arrondis au satoshi supérieur pour les paiements, les augmentations de frais et les envois depuis le portefeuille.
- Le personnel du point de vente peut enregistrer des ventes consécutives sans atteindre la limite de factures.
- Corrections des taux de change, des paiements, des Boltcards et des restrictions de chemin des clés API.

Si vous mettez à jour une version antérieure à 2.5.0, lisez d’abord les [notes de mise à jour vers 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).

[Notes de version complètes](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
