# Encoche

Une encoche animée en haut de l'écran pour Windows 11, sous forme de widget [Seelen UI](https://github.com/eythaann/Seelen-UI).

**An animated, Dynamic Island-style notch for Windows 11:** notifications, music, volume, Pomodoro, Home Assistant and Bambu Lab prints. [Read this in English](#english)

![Encoche en action / Encoche in action](docs/demo.gif)

*Le vrai widget, filmé en simulation avec des données inventées. / The real widget, recorded in a simulation with made-up data.*

**Nouveau dans la 1.1 / New in 1.1**

| | |
|---|---|
| ![Imprimante 3D / 3D printer](docs/v1.1/printer.jpg) | ![Applis et dossiers / Apps and folders](docs/v1.1/app-folders.jpg) |

## Ce qu'elle fait

![Aperçu d'Encoche](docs/apercu.png)

- **Notifications Windows** en direct (Discord compris), avec aperçu, ouverture au clic et réponse quand l'application le permet
- **Musique** : pochette, commandes et teinte assortie
- **Volume** général, micro et par application
- **Pomodoro**, **tâches**, **étagère de fichiers** par glisser-déposer
- **Presse-papiers** : ce qui ressemble à un mot de passe est masqué ; effacement automatique en option
- **Micro Discord** : durée, couper le micro ou le son
- **Home Assistant** : jusqu'à 4 boutons (lumières, scènes, scripts, prises)
- **Imprimante 3D Bambu Lab**, via Home Assistant : caméra ou aperçu, progression, températures, bobines de l'AMS, alerte de fin ; pause et arrêt avec confirmation
- **Applis et dossiers** : tes applications à portée de main ; pose l'une sur l'autre pour créer un dossier
- **Onglets à ta façon** : l'icône de réglage, à côté de la date, permet de masquer et de déplacer les onglets
- **Résumé après un jeu** : ce qui est arrivé en plein écran est gardé en mémoire, puis résumé au retour
- **Molette** sur l'encoche pour le volume, **Win + Alt + E** pour l'ouvrir au clavier (modifiable dans Seelen UI)
- **Serveurs** : point rouge si l'un d'eux ne répond plus

Elle se réduit à un trait au-dessus des fenêtres, disparaît en plein écran et respecte le mode Ne pas déranger.

## Installation

Il faut Windows et Seelen UI 2.9.0 ou plus récent.

1. Télécharge [encoche.zip](https://github.com/Slicey49/encoche-seelen/raw/main/encoche.zip) et décompresse-le.
2. Copie le dossier `encoche` dans `%APPDATA%\com.seelen.seelen-ui\widgets\`.
3. Dans les paramètres de Seelen UI, ouvre **Encoche** et active le widget. S'il n'apparaît pas, redémarre Seelen UI. Après une mise à jour, désactive puis réactive le widget s'il a disparu.

Conseil : dans **Icônes volantes** (Flyouts), désactive notifications, volume et média pour éviter les doublons.

### Home Assistant (facultatif)

1. Renseigne l'adresse dans les réglages d'Encoche, par exemple `http://homeassistant.local:8123`.
2. Dans Home Assistant : profil > Sécurité > crée un jeton d'accès longue durée. Un utilisateur dédié sans droits d'administrateur est préférable.
3. Colle-le dans l'onglet Maison de l'encoche, jamais ailleurs.

## Vie privée

- Seules les adresses du réseau local sont contactées ; les adresses Internet sont refusées, et les images distantes des notifications ne sont pas chargées.
- Aucun accès à ton compte Discord : l'encoche lit les notifications que Windows affiche.
- Le jeton Home Assistant est chiffré sur le disque. Cela protège d'une lecture directe du fichier, pas d'un logiciel malveillant déjà présent sur ta session.
- La détection des mots de passe est approximative : un mot de passe très simple peut rester visible.

## Limites connues

- Pas de participants ni de bouton pour raccrocher un appel Discord.
- L'effacement du presse-papiers concerne l'historique de Seelen UI, pas celui de Windows (Win + V).
- Les boutons pause et arrêt n'apparaissent que si l'intégration Bambu Lab de Home Assistant les fournit.
- Seelen UI demande une autorisation à la première ouverture d'une appli.
- Le widget s'affiche sur l'écran principal seulement.
- Testé sur un seul PC pour l'instant. Le suivi d'imprimante, les boutons et la réponse aux notifications ont surtout été testés en simulation. Les retours sont les bienvenus dans les [Issues](../../issues).

## Développement

```bash
npm install
npm run build   # produit widget/encoche
npm test        # nécessite Chrome ; chemin réglable avec la variable CHROME
```

## Licence

[AGPL-3.0-only](LICENSE). Le widget embarque [`@seelen-ui/lib`](https://www.npmjs.com/package/@seelen-ui/lib) (AGPL-3.0) et l'API JavaScript de [Tauri](https://github.com/tauri-apps/tauri) (MIT ou Apache-2.0). Projet indépendant, sans lien avec Seelen, Discord, Bambu Lab ou Home Assistant.

---

## English

An animated notch at the top of your Windows 11 screen, built as a [Seelen UI](https://github.com/eythaann/Seelen-UI) widget. The interface follows Seelen UI's language: French, or English for every other language.

**Features:** live Windows notifications (open, and reply when the app allows it), music, per-app volume, Pomodoro, tasks, drag-and-drop file shelf, clipboard with password hiding, Discord microphone status, Home Assistant buttons, app launcher with folders (drop one app onto another), tabs you can hide and reorder (the sliders icon next to the date), Bambu Lab printer through Home Assistant (camera, progress, temperatures, AMS colors, pause and stop with confirmation), a recap of what you missed in full screen, mouse-wheel volume, a Win + Alt + E shortcut, and server monitoring. It shrinks above windows, hides in full screen and respects Do not disturb.

**Install** (Windows, Seelen UI 2.9.0 or later):
1. Download [encoche.zip](https://github.com/Slicey49/encoche-seelen/raw/main/encoche.zip) and unzip it.
2. Copy the `encoche` folder to `%APPDATA%\com.seelen.seelen-ui\widgets\`.
3. Open **Encoche** in Seelen UI's settings and enable it. Restart Seelen UI if it isn't listed. After an update, turn the widget off and on if it has disappeared.

**Home Assistant (optional):** set its address in the widget settings, create a long-lived access token (ideally for a dedicated non-admin user) and paste it in the notch's Home tab only.

**Privacy:** only local network addresses are contacted, and your Discord account is never accessed. The token is encrypted on disk, which does not protect against malware already running in your session. Password detection is a heuristic and can miss simple passwords.

**Known limits:** primary monitor only, no Discord call participants or hang-up button, and clipboard clearing covers Seelen UI's history, not Windows' own. Tested on a single PC so far; printer tracking, buttons and replies were mostly tested in simulation. Feedback is welcome in [Issues](../../issues), and a star helps others find the project.

**License:** [AGPL-3.0-only](LICENSE). Independent project, not affiliated with Seelen, Discord, Bambu Lab or Home Assistant.
