# ecc-dropdown

Ein kleines Dropdown **„ECC: An / Aus“** direkt über dem Eingabefeld von Claude Code.
Damit schaltest du das Plugin ECC (`ecc@synced`) mit einem Klick ein oder aus.

## Voraussetzung

Das Plugin **ecc-switch** muss installiert sein. Das Dropdown ruft beim Umschalten
`/ecc-switch:on` bzw. `/ecc-switch:off` auf. Diese Befehle schalten ECC um und
speichern den Wunsch auch im Setup-Skript deiner Cloud-Umgebung (einmal bestätigen).
Die Änderung wirkt ab der nächsten Session.

## Installation

### In der Claude-App (Desktop oder claude.ai/code)

1. Klicke auf **+** neben dem Eingabefeld.
2. Wähle **Plugins** → **Add marketplace** und gib ein: `hallo704/ecc-dropdown`
3. Danach **Add plugin** → **ecc-dropdown** auswählen.
4. Eine neue Session starten – das Dropdown erscheint über dem Eingabefeld.

### Im Terminal (Claude Code), am Prompt

```
/plugin install ecc-dropdown --marketplace hallo704/ecc-dropdown
```

Bei „Add marketplace?“ mit `y` bestätigen, dann den Bereich **user** mit Enter wählen.

### Aus der Shell

```bash
claude plugin install ecc-dropdown --marketplace hallo704/ecc-dropdown
```

## Bedienung

- Das Dropdown zeigt beim Start, ob ECC gerade an oder aus ist.
- Anderen Wert wählen → der passende `/ecc-switch`-Befehl läuft automatisch.
- Während des Umschaltens steht „wird umgeschaltet…“ daneben.
- Ist ECC gar nicht installiert, wird das Dropdown nicht angezeigt.

## Deinstallieren

```bash
claude plugin uninstall ecc-dropdown
```
