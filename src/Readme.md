# Study Sprint 🚀

A modern productivity timer application built with **React + TypeScript**.

Study Sprint is designed to help users improve focus and productivity by using sprint-based work sessions, tracking completed sessions, and displaying productivity statistics.

---

# ✨ Features

## ⏱ Focus Timer

* Countdown timer for focused study/work sessions
* Start, Pause, Resume, and Reset functionality
* Real-time timer updates
* Progress tracking during sessions

## 🎯 Multiple Focus Modes

Users can choose different productivity modes:

* Sprint — 25 minutes
* Deep Work — 50 minutes
* Short Break — 5 minutes

## 📊 Productivity Statistics

The dashboard displays:

* Total focused minutes
* Number of completed sessions
* Completion percentage

## 📝 Dynamic Today's Log

* Automatically records completed sessions
* Shows session name and duration
* Displays completion status
* Updates dynamically after every completed timer

## 💾 Local Storage Support

* Saves user sessions automatically
* Keeps data available after browser refresh
* Provides persistent productivity tracking

## 🗑 Clear History

* Allows users to remove all saved sessions
* Resets productivity statistics

## 📱 Responsive Design

* Optimized for desktop
* Compatible with tablets
* Mobile-friendly layout

---

# 🛠 Technologies Used

* React
* TypeScript
* Vite
* CSS3
* React Hooks

  * useState
  * useEffect
* Browser Local Storage

---

# 📂 Project Structure

```
src
│
├── components
│   │
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── TimerBoard.tsx
│   ├── StatsPanel.tsx
│   └── LogSection.tsx
│
├── pages
│   │
│   └── Home.tsx
│
├── styles
│   │
│   └── global.css
│
├── App.tsx
│
└── main.tsx
```

---

# ⚙️ Installation & Setup

## Clone Repository

```
git clone your-repository-link
```

## Navigate to Project Folder

```
cd study-sprint
```

## Install Dependencies

```
npm install
```

## Run Development Server

```
npm run dev
```

The application will start running on the local development server.

---

# 🎮 How To Use

1. Open the application.
2. Select a focus mode according to your task.
3. Click the Start Sprint button.
4. The timer will begin counting down.
5. Pause or resume the timer when required.
6. After completing the session, it will automatically appear in Today's Log.
7. Check updated statistics in the dashboard.
8. Use Clear History to remove previous records.

---

# 🧠 Application Architecture

The application follows a component-based React architecture.

## Home Component

The Home component works as the main parent component.

Responsibilities:

* Manages application state
* Stores completed sessions
* Handles localStorage operations
* Passes data to child components

## Hero Component

Responsibilities:

* Controls countdown timer
* Handles focus mode selection
* Manages Start, Pause, Resume, and Reset actions
* Sends completed sessions back to Home

## TimerBoard Component

Responsibilities:

* Displays formatted timer
* Shows minutes and seconds
* Updates according to timer state

## StatsPanel Component

Responsibilities:

* Calculates productivity statistics
* Displays total focus time
* Shows completed sessions
* Provides clear history functionality

## LogSection Component

Responsibilities:

* Displays completed sessions
* Shows session details
* Updates dynamically with new records

---

# 🔄 Data Flow

```
User Starts Timer

        ↓

Hero Component

        ↓

Timer Completes

        ↓

onComplete Callback

        ↓

Home Component Updates Logs

        ↓

StatsPanel + LogSection Refresh Data
```

---

# 💡 Key React Concepts Used

## State Management

useState is used for:

* Timer values
* Selected mode
* Running status
* Session logs

## Side Effects

useEffect is used for:

* Running timer intervals
* Saving data to localStorage

## Props Communication

Props are used to pass:

* Timer completion data
* Logs
* Functions between components

---

# 🚀 Future Improvements

Future versions can include:

* User authentication
* Cloud database integration
* Weekly productivity reports
* Custom timer settings
* Reminder notifications
* Progress charts
* Multiple user accounts

---

# 📸 Screenshots

Add screenshots of:

* Application Home Page
* Running Timer
* Statistics Dashboard
* Today's Log Section

---

# 👩‍💻 Author

Your Name

---

# 📄 License

This project is developed for educational and learning purposes.
