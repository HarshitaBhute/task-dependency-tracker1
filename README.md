# Task Dependency Tracker 🚀

A full-stack task management system that supports **task dependencies**, **automatic status updates**, and an **interactive dependency graph with drag & drop**.

This project demonstrates backend correctness, frontend usability, and graph-based reasoning — built as an SDE Intern–level assignment.

---

## ✨ Features

### Backend (Django + DRF)
- CRUD APIs for tasks
- Task dependency management
- Circular dependency detection using DFS
- Automatic status update:
  - When a dependency is completed → dependent task moves to `in_progress`
- Clean REST architecture

### Frontend (React + Vite)
- Add / view tasks
- Add task dependencies via UI
- Real-time dependency visualization
- Status-based node coloring
- Fully interactive canvas graph

### Graph Visualization (Canvas)
- Draggable nodes (mouse drag & drop)
- Dependency edges rendered dynamically
- Color-coded task states:
  - 🟢 Completed
  - 🔵 In Progress
  - 🔴 Blocked
  - ⚪ Pending

---

## 🛠 Tech Stack

| Layer      | Technology |
|-----------|-----------|
| Backend   | Django, Django REST Framework |
| Frontend  | React, Vite |
| Graph     | HTML Canvas |
| Database  | SQLite (default), MySQL config included |
| Styling   | Custom CSS / Tailwind-inspired UI |

---

## ▶️ How to Run the Project

### 1️⃣ Backend Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
