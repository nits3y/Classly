# Classly

Classly is a desktop-installable classroom management web application designed to simplify and streamline teachers' daily responsibilities. It provides an all-in-one platform for managing student records, recording grades and examination scores, tracking attendance, organizing class schedules, and generating academic reports.

Built with modern web technologies and packaged as an installable Progressive Web App (PWA), Classly combines the flexibility of a web interface with the convenience of native desktop software — installable directly from the browser, no app store required.

## Features

### Dashboard
A quick orientation screen showing total classes, total students, today's class count, and attendance rate, along with a chronological list of the day's scheduled classes.

### Schedule
Central hub for managing class sections. Each schedule entry includes subject name, subject code, EDP code, section number, room/address, days of the week, time start/end, and year standing. Clicking a schedule opens a detail modal with quick access to Attendance, Record Score, Add Student, Manage Class, and Attendance List.

### Add Student
Supports fast bulk-adding of students by pasting raw spreadsheet rows (tab-separated) directly from Excel or Google Sheets. Parses ID number, full name, course, year level, contact number, and email, with a live preview table before committing the import.

### Attendance
A grid-based attendance interface where each student is represented as a tappable box (toggles between present and absent). Includes:
- Auto-sizing grid that always fits the full roster on screen with no scrolling
- Adjustable grid/text size controls
- A maximize mode that hides the sidebar to free up screen space for roll call or projection
- Session history browsing for past attendance dates
- Copy-to-clipboard support for pasting attendance data into spreadsheets

### Attendance List
A matrix view of attendance history — students as rows, dates as columns — with per-column copy support, so a full semester's attendance can be reviewed or exported at a glance.

### Manage Class
View all students enrolled in a specific schedule along with their full information. Supports transferring a student to a different schedule and removing a student from the class roster.

### Record Score
A spreadsheet-style grading interface organized by term (Prelim, Midterm, Pre-Final, Final) and activity type (Quiz, Assignment, Graded Activity, Oral Participation, Exam). Each activity column supports a custom title, description, and max score, with inline score entry and per-column or full-grid copy-to-clipboard export for use in Excel or Google Sheets.

## Tech Stack

- **Frontend:** React + Vite
- **Storage:** Local-first using IndexedDB (via Dexie.js), with optional cloud sync planned for a future release
- **Installability:** Configured as a Progressive Web App (PWA) so it can be installed directly from the browser onto a desktop, behaving like a native application

## Project Status

Classly is under active development. The current focus is on building out the core modules — Schedule, Attendance, Record Score, and Manage Class — based on finalized UI/UX specifications before moving on to Reports and broader student management features.

## Getting Started

```bash
# Clone the repository
git clone <repo-url>
cd classly

# Install dependencies
npm install

# Run the development server
npm run dev
```

## License

To be determined.