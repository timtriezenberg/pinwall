# Timinote

A Milanote-style visual board your team edits together in real time. Runs on Firebase (free Spark plan) and GitHub Pages.

Open the site, create a workspace, and share the workspace link. Anyone with that link can view and edit.

## The look

The colours, lettering and shapes live in `pink-moose/` (a stylesheet, a small script and fonts) on top of the styles in `index.html`. They only change how things are drawn, never what is saved. To go back to the earlier look, remove the marked lines near `</head>` and the script line before `</body>` in `index.html`; the page as it was is on the branch `before-pink-moose`. The navy and cream colours used on December 26 are on the branch `before-new-colors`. The first, darker royal blue is on `before-lighter-blue`. `pink-moose/?demo` opens made-up boards for trying changes.

## On the TV

**TV** fills the screen, hides the toolbars and makes the text big enough to read from the couch. A link ending in `/tv` opens that way.

| Key | What it does |
| --- | --- |
| Left, Right | The board before or after on the same page |
| Down, Up (or Space) | The next or last part of a big board |
| Enter | Pick a board with the arrows, Enter again opens it |
| Home, Backspace | Home, or one board up |
| W | This week's TADAS, a block for each person |
| M | The meeting board |
| B | Find a board |
| + and - | Text size, 0 shows the whole board |
| Esc | Leave TV mode |

A clicker's Page Up and Page Down step through everything in order. With a mouse, move it to bring up the bar at the bottom, click a board to open it and drag or scroll to move around.

**Meeting board** (M in TV mode, or Ctrl K) makes one board for each Monday inside a Meetings board on Home: agenda, new topics, decisions and that week's TADAS. Agenda lines repeat every week, and topics nobody ticked off move on to the next meeting.

## Backups

The first time anyone opens the workspace each day, a copy of every board, card and small picture is saved inside the workspace and kept for 30 days. **Export > Daily backups** brings back a deleted board or card. It only adds what is missing and never changes cards that are there now. Videos, Office files and PDFs over 600 KB are not copied, and changes made later the same day are in the next day's copy unless someone presses **Back up now**. Because the copies live in the same Firebase project, **Save a copy to this computer** is worth pressing now and then.

## Tasks

**TADAS** puts this week's note on the board, with a line for each person on the team. Every line is saved by itself, so several people can type at once. Pressing it again that week goes back to the same note, wherever it is; a new week starts a new one, and old notes stay.

**Email TADAS** turns that note into a new email in the sender's own Gmail, with the recipients and subject filled in and blank names left out. The sender reads it over and presses Send; Timinote sends nothing. Addresses are kept only in the browser where they were entered, never in the workspace or this repository. The arrow next to the button opens them, and **Copy setup link** carries them to another device.

Press the person icon next to any to-do to pick who does it and by when, or fill in Owner and Date in a database. **My week**, behind the same arrow, gathers each person's open tasks from every board. A link ending in `/week-Name` opens that person's list.
