import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2.5.1:0',
  releaseNotes: {
    en_US: `Updated BTCPay Server to 2.5.1 and NBXplorer to 2.6.27.

**Changes to check**

- Running a report now also requires permission to view the data it contains.
- Pay Buttons and unauthenticated BitPay API requests can no longer set per-invoice notification URLs. Store webhooks still work. To set a notification URL through the BitPay API, authenticate the request.
- For path-restricted Greenfield API keys, use the paths in BTCPay's API documentation in your rules and standard payment method IDs such as BTC-CHAIN or BTC-LN in your requests.
- Reset a Boltcard on its current pull payment before moving it to another.

**Fixes and security**

- Sign-in by QR code now asks you to confirm the account, and a password change invalidates unused codes.
- Greenfield responses hide Lightning invoice preimages until the corresponding payment settles.
- Fractional on-chain fees round up to the next satoshi for payouts, fee bumps and wallet sends.
- Point of Sale staff who can view the store's invoices can ring up consecutive sales without hitting the public invoice rate limit.
- Fixes for exchange rates and payouts.

If you are updating from before 2.5.0, read the [2.5.0 upgrade notes](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0) first.

[Full release notes](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
    es_ES: `BTCPay Server actualizado a 2.5.1 y NBXplorer a 2.6.27.

**Cambios a revisar**

- Ejecutar un informe ahora también requiere permiso para ver los datos que contiene.
- Los botones de pago y las solicitudes no autenticadas a la API de BitPay ya no pueden indicar una URL de notificación por factura. Los webhooks de la tienda siguen funcionando. Autentica la solicitud para indicar una URL de notificación a través de la API de BitPay.
- Si usas claves de la API de Greenfield con restricciones de ruta, usa las rutas de la documentación de la API de BTCPay en tus reglas e identificadores estándar de métodos de pago como BTC-CHAIN o BTC-LN en tus solicitudes.
- Restablece la Boltcard en su pull payment actual antes de vincularla a otro.

**Correcciones y seguridad**

- El inicio de sesión con código QR ahora pide confirmar la cuenta, y un cambio de contraseña invalida los códigos no usados.
- Las respuestas de Greenfield ocultan las preimágenes de las facturas Lightning hasta que se liquida el pago correspondiente.
- Las comisiones on-chain fraccionarias se redondean al siguiente satoshi en pagos, aumentos de comisión y envíos desde la billetera.
- El personal del punto de venta con permiso para ver las facturas de la tienda puede registrar ventas consecutivas sin alcanzar el límite público de creación de facturas.
- Correcciones en tipos de cambio y pagos.

Si actualizas desde una versión anterior a 2.5.0, lee primero las [notas de actualización a 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).

[Notas completas](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
    de_DE: `BTCPay Server auf 2.5.1 und NBXplorer auf 2.6.27 aktualisiert.

**Zu prüfende Änderungen**

- Das Ausführen eines Berichts erfordert jetzt zusätzlich die Berechtigung, die enthaltenen Daten anzusehen.
- Zahlungsbuttons und nicht authentifizierte BitPay-API-Anfragen können keine Benachrichtigungs-URL pro Rechnung mehr angeben. Shop-Webhooks funktionieren weiterhin. Authentifizieren Sie die Anfrage, um eine Benachrichtigungs-URL über die BitPay-API anzugeben.
- Verwenden Sie bei pfadbeschränkten Greenfield-API-Schlüsseln die Pfade aus der BTCPay-API-Dokumentation in Ihren Regeln und Standard-IDs für Zahlungsmethoden wie BTC-CHAIN oder BTC-LN in Ihren Anfragen.
- Setzen Sie eine Boltcard in ihrer aktuellen Pull-Zahlung zurück, bevor Sie sie einer anderen zuordnen.

**Fehlerbehebungen und Sicherheit**

- Die Anmeldung per QR-Code fragt jetzt nach einer Bestätigung des Kontos, und eine Passwortänderung macht unbenutzte Codes ungültig.
- Greenfield-Antworten verbergen Preimages von Lightning-Rechnungen, bis die jeweilige Zahlung abgeschlossen ist.
- Gebrochene On-Chain-Gebühren werden bei Auszahlungen, Gebührenerhöhungen und Wallet-Sendungen auf den nächsten Satoshi aufgerundet.
- Kassenpersonal mit Zugriff auf die Rechnungen des Shops kann Verkäufe nacheinander erfassen, ohne das öffentliche Ratenlimit für die Rechnungserstellung zu erreichen.
- Fehlerbehebungen bei Wechselkursen und Auszahlungen.

Wenn Sie von einer Version vor 2.5.0 aktualisieren, lesen Sie zuerst die [Hinweise zum Update auf 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).

[Vollständige Versionshinweise](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
    pl_PL: `Zaktualizowano BTCPay Server do 2.5.1 i NBXplorer do 2.6.27.

**Zmiany do sprawdzenia**

- Uruchomienie raportu wymaga teraz także uprawnienia do wyświetlania zawartych w nim danych.
- Przyciski płatności i nieuwierzytelnione żądania do API BitPay nie mogą już podawać adresów URL powiadomień dla poszczególnych faktur. Webhooki sklepu nadal działają. Aby podać adres URL powiadomień przez API BitPay, uwierzytelnij żądanie.
- W regułach kluczy API Greenfield z ograniczeniami ścieżek używaj ścieżek z dokumentacji API BTCPay. W żądaniach używaj standardowych identyfikatorów metod płatności, takich jak BTC-CHAIN lub BTC-LN.
- Zresetuj kartę Boltcard w ramach przypisanej do niej płatności typu Pull Payment, zanim przypiszesz ją do innej.

**Poprawki i bezpieczeństwo**

- Logowanie kodem QR prosi teraz o potwierdzenie konta, a zmiana hasła unieważnia nieużyte kody.
- Odpowiedzi Greenfield ukrywają preimage faktur Lightning do czasu rozliczenia odpowiedniej płatności.
- Ułamkowe opłaty on-chain są zaokrąglane w górę do pełnego satoshi przy wypłatach, podbijaniu opłat i wysyłkach z portfela.
- Obsługa punktu sprzedaży z uprawnieniami do wglądu w faktury sklepu może rejestrować kolejne transakcje bez osiągania publicznego limitu częstotliwości tworzenia faktur.
- Poprawki kursów wymiany i wypłat.

Jeśli aktualizujesz z wersji starszej niż 2.5.0, najpierw przeczytaj [uwagi dotyczące aktualizacji do 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).

[Pełne informacje o wydaniu](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
    fr_FR: `BTCPay Server mis à jour vers 2.5.1 et NBXplorer vers 2.6.27.

**Changements à vérifier**

- L’exécution d’un rapport exige désormais aussi l’autorisation de voir les données qu’il contient.
- Les boutons de paiement et les requêtes non authentifiées à l’API BitPay ne peuvent plus définir d’URL de notification par facture. Les webhooks de boutique continuent de fonctionner. Authentifiez la requête pour définir une URL de notification via l’API BitPay.
- Pour les clés de l’API Greenfield limitées à certains chemins, utilisez dans vos règles les chemins indiqués dans la documentation de l’API de BTCPay. Utilisez dans vos requêtes les identifiants standard de moyens de paiement, comme BTC-CHAIN ou BTC-LN.
- Réinitialisez une Boltcard sur le paiement par retrait auquel elle est liée avant de l’associer à un autre.

**Corrections et sécurité**

- La connexion par code QR demande désormais de confirmer le compte, et un changement de mot de passe invalide les codes inutilisés.
- Les réponses de Greenfield masquent les préimages des factures Lightning jusqu’au règlement du paiement correspondant.
- Les frais on-chain fractionnaires sont arrondis au satoshi supérieur pour les paiements, les augmentations de frais et les envois depuis le portefeuille.
- Le personnel du point de vente autorisé à consulter les factures de la boutique peut enchaîner les ventes sans atteindre la limite publique de création de factures.
- Corrections des taux de change et des paiements.

Si vous mettez à jour une version antérieure à 2.5.0, lisez d’abord les [notes de mise à jour vers 2.5.0](https://github.com/Start9Labs/btcpayserver-startos/releases/tag/v2.5.0_0).

[Notes de version complètes](https://github.com/btcpayserver/btcpayserver/releases/tag/v2.5.1)`,
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
