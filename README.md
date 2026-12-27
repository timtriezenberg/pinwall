# Timinote

A Milanote-style visual board your team edits together in real time. Runs on Firebase (free Spark plan) and GitHub Pages.

Open the site, create a workspace, and share the workspace link. Anyone with that link can view and edit.

## Tasks

**TADAS** puts this week's note on the board, with a line for each person on the team. Every line is saved by itself, so several people can type at once. Pressing it again that week goes back to the same note, wherever it is; a new week starts a new one, and old notes stay.

**Email TADAS** turns that note into a new email in the sender's own Gmail, with the recipients and subject filled in and blank names left out. The sender reads it over and presses Send; Timinote sends nothing. Addresses are kept only in the browser where they were entered, never in the workspace or this repository. The arrow next to the button opens them, and **Copy setup link** carries them to another device.

Press the person icon next to any to-do to pick who does it and by when, or fill in Owner and Date in a database. **My week**, behind the same arrow, gathers each person's open tasks from every board. A link ending in `/week-Name` opens that person's list.
