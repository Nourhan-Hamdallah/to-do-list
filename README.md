# 📝 Interactive To-Do List App

A dynamic, responsive, and modern To-Do List web application designed to help users manage their daily tasks efficiently. This project showcases dynamic DOM manipulation and data persistence using native JavaScript.

---

## 🚀 Features

* **Add Tasks:** Quickly add new tasks via the "Add" button or by pressing the **Enter** key.
* **Toggle Status:** Click on any task to mark it as completed (toggles a `.checked` class for styling).
* **Delete Tasks:** Remove tasks instantly by clicking the delete icon (`×`).
* **Data Persistence (LocalStorage):** Tasks are automatically saved to the browser's local storage, so they don't disappear when the page is refreshed.
* **Validation:** Prevents users from adding empty tasks using built-in browser alerts.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure for the layout and task input controls.
* **CSS3:** Custom styles for the container, interactive buttons, responsive rows, and checked active states.
* **JavaScript (ES6+):** * Dynamic DOM creation (`createElement`, `appendChild`).
    * Efficient **Event Delegation** for handling dynamic lists.
    * Keyboard event listening (`keydown` for the Enter key).
    * **Web Storage API** (`localStorage`) for saving and loading states.

---

## 📁 File Structure

```text
├── index.html       # The application's UI structure
├── style.css        # Custom layout styling and behavior animations
├── list.js          # Main JavaScript functionality and logic
└── assets/          # Icons (clipboard-list-solid-full.svg, etc.)
