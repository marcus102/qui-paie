export const STRINGS = {
  fr: {
    appName: "Qui Paie Local",

    homeTitle: "On fait une table ?",
    host: "Je suis l’hôte",
    guest: "Je suis invité",
    settings: "Réglages",

    createSession: "Créer une session",
    yourName: "Votre prénom",
    namePlaceholder: "Ex: Awa",
    chooseUsage: "Choisir l'usage",
    whoPays: "Qui paye l'addition",
    whoStarts: "Qui commence",
    fairMode: "Mode équitable",
    fairModeHint: "Réduit les répétitions (local uniquement)",
    startSearch: "Démarrer la recherche",
    addManually: "Ajouter manuellement",

    nearbyPeople: "Personnes visibles",
    inTable: "À table",
    add: "Ajouter",
    remove: "Retirer",
    runDraw: "Lancer le tirage",
    needTwo: "Ajoute au moins 2 personnes",

    manualAddTitle: "Ajouter un nom",
    cancel: "Annuler",
    confirmAdd: "Ajouter",

    guestVisible: "Je deviens visible",
    startVisibility: "Démarrer la visibilité",
    stop: "Arrêter",
    visibleHint: "Active Wi‑Fi + Bluetooth, puis reste sur cet écran.",

    drawing: "Tirage en cours…",

    resultPaysPrefix: "C’est",
    resultPaysSuffix: "qui paie 🎉",
    resultStartsSuffix: "commence ✅",

    drawAgain: "Refaire un tirage",
    finish: "Terminer",

    language: "Langue",
    french: "Français",
    english: "English",

    permissionTitle: "Permissions requises",
    permissionBody:
      "Sur Android, autorise Bluetooth (scan/connexion) et parfois la localisation. Sur iOS, accepte l’accès au réseau local si demandé.",

    hostQRTitle: "QR de la session",
    showHostQR: "Afficher le QR",
    scanGuestQR: "Scanner QR invité",
    joinByQR: "Rejoindre via QR",
    scanHostQR: "Scanner le QR de l’hôte",
    myQRTitle: "Mon QR",
    presentToHost: "Présente ce QR à l’hôte",
    cameraPermission: "Accès caméra requis",
    cameraPermissionHint: "Autorise la caméra pour scanner les QR codes.",
  },
  en: {
    appName: "Qui Paie Local",

    homeTitle: "Start a table?",
    host: "I’m the host",
    guest: "I’m a guest",
    settings: "Settings",

    createSession: "Create a session",
    yourName: "Your name",
    namePlaceholder: "e.g., Awa",
    chooseUsage: "Choose a mode",
    whoPays: "Who pays the bill",
    whoStarts: "Who goes first",
    fairMode: "Fair mode",
    fairModeHint: "Reduces repeats (local only)",
    startSearch: "Start search",
    addManually: "Add manually",

    nearbyPeople: "People nearby",
    inTable: "In the table",
    add: "Add",
    remove: "Remove",
    runDraw: "Run the draw",
    needTwo: "Add at least 2 people",

    manualAddTitle: "Add a name",
    cancel: "Cancel",
    confirmAdd: "Add",

    guestVisible: "Become visible",
    startVisibility: "Start visibility",
    stop: "Stop",
    visibleHint: "Turn on Wi‑Fi + Bluetooth, then stay on this screen.",

    drawing: "Drawing…",

    resultPaysPrefix: "",
    resultPaysSuffix: "pays 🎉",
    resultStartsSuffix: "starts ✅",

    drawAgain: "Draw again",
    finish: "Finish",

    language: "Language",
    french: "Français",
    english: "English",

    permissionTitle: "Permissions required",
    permissionBody:
      "On Android, allow Bluetooth (scan/connect) and sometimes Location. On iOS, allow Local Network if prompted.",

    hostQRTitle: "Session QR",
    showHostQR: "Show QR",
    scanGuestQR: "Scan guest QR",
    joinByQR: "Join via QR",
    scanHostQR: "Scan host QR",
    myQRTitle: "My QR",
    presentToHost: "Show this QR to the host",
    cameraPermission: "Camera permission required",
    cameraPermissionHint: "Allow camera access to scan QR codes.",
  },
} as const;

export type I18nKey = keyof typeof STRINGS.fr;
export type Lang = keyof typeof STRINGS;

export function t(lang: Lang, key: I18nKey): string {
  return (STRINGS[lang] as any)[key] ?? STRINGS.fr[key];
}
