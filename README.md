# FocusFlow – Study Timer

A Pomodoro-style desktop study timer built with Electron.js, Node.js, HTML, CSS and vanilla JavaScript.

## Description

FocusFlow helps students organize their study time into focused work sessions and short breaks. It runs in its own desktop window and remembers how many focus sessions you have completed, even after the app is closed.

## Objectives

- Build a working desktop application using Electron.js.
- Practice HTML, CSS and JavaScript (DOM, events, timers, local storage).
- Understand the Electron main process and renderer process.
- Follow Electron security best practices.

## Features

- Focus timer (25 minutes) and Break timer (5 minutes), shown in MM:SS format.
- Start, Pause and Reset controls.
- Focus / Break mode switching (the timer resets when the mode changes).
- Completed focus-session counter saved with local storage.
- Message shown when a session finishes; the timer stops automatically.
- Dark, modern interface with a progress bar and mode-based accent colors.
- Accurate timing based on the system clock, even if the window is inactive.

## Technologies Used

- Electron.js
- Node.js and npm
- HTML5
- CSS3
- JavaScript (vanilla)

## Installation

1. Install [Node.js](https://nodejs.org) (LTS version).
2. Clone or download this repository.
3. Open a terminal in the project folder and run:

```
npm install
```

## How to Run

```
npm start
```

## Project Structure

```
FocusFlow-Study-Timer/
├── package.json    # project information and start script
├── main.js         # Electron main process (creates the window)
├── index.html      # page structure
├── style.css       # styling
├── renderer.js     # timer logic and local storage
├── README.md       # project documentation
└── .gitignore      # files Git should ignore
```

## Future Improvements

- Customizable focus and break durations.
- Sound or desktop notification when a session ends.
- Automatic switch to break mode after a focus session.
- Daily and weekly study statistics.
- Long break after every four focus sessions.
- Packaging as an installable .exe file.

## Author
Zohana Ali

Computer Science and Engineering (CSE) Student
Bangladesh Army University of Science and Technology (BAUST), Saidpur, Bangladesh

GitHub: https://github.com/dashboard
