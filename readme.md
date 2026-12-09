# Activity Logger

A simple desktop app to log daily activities by category and duration. Built with Electron, Tailwind CSS, and Chart.js.

## Features

- Add activities with category and duration
- Quick-add buttons for 15, 30, 60 min
- View total time logged for the day
- Achievements for milestones (1 hour, 2 hours)
- Pie chart showing activity breakdown
- Dark/Light mode toggle
- Export activities as CSV
- Backup activities as JSON
- Responsive layout

## Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd activity-logger
```
Install dependencies:
```bash
npm install
```

Run Tailwind in watch mode:
```bash
npm run build:css
```

Start the app:
```bash
npm start
```
## Usage

Select a date, category, and enter duration to log activity.

Use quick-add buttons to add common durations.

Check totals, achievements, and activity breakdown chart.

Export CSV or backup JSON as needed.

Toggle Dark/Light mode.

## Project 
```
activity-logger/
├─ main.js
├─ preload.js
├─ renderer.js
├─ index.html
├─ package.json
├─ style.css
├─ data/
├─ activities_export.csv
├─ activities_backup.json
└─ README.md
```

[*original project was published on 2 Jan 2026*]