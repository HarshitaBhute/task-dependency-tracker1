
---

# 📄 DECISIONS.md (CREATE NEW FILE)

👉 **Right-click** in root folder  
👉 **New File → DECISIONS.md**  
👉 **Paste this exactly**

```md
# Design & Architecture Decisions

This document explains the reasoning behind key technical and architectural choices made in the Task Dependency Tracker project.

---

## 1. Backend Framework: Django + DRF

**Why Django?**
- Rapid development
- Strong ORM support
- Built-in admin & migrations

**Why Django REST Framework?**
- Clean REST APIs
- Serializer-based validation
- Easy integration with frontend clients

---

## 2. Task Dependency Modeling

Dependencies are modeled as a **separate table** instead of a self-referencing many-to-many field.

**Benefits:**
- Easier cycle detection
- Cleaner API structure
- Explicit control over dependency logic

---

## 3. Circular Dependency Detection

Implemented using **Depth First Search (DFS)**.

**Reason:**
- Graph-based problem
- DFS efficiently detects cycles
- Prevents invalid task graphs

---

## 4. Automatic Status Update

Business rule implemented:
- If all dependencies of a task are completed → task becomes `in_progress`

This logic lives in the backend to ensure:
- Data consistency
- Single source of truth

---

## 5. Frontend Framework: React (Vite)

**Why React?**
- Component-based UI
- State-driven rendering
- Easy API integration

**Why Vite?**
- Faster dev server
- Simple configuration
- Modern tooling

---

## 6. Graph Visualization Using Canvas

**Why Canvas instead of SVG / libraries?**
- Full control over rendering
- Lightweight
- Demonstrates low-level understanding

**Features implemented:**
- Manual node positioning
- Drag & drop support
- Edge rendering
- Status-based coloring

---

## 7. UI Design Decisions

- Dark theme for clarity
- Section-based layout
- Visual feedback for actions
- Focus on usability over heavy animations

---

## 8. Trade-offs

- SQLite used by default for simplicity
- MySQL config provided but optional
- No auth (out of scope for assignment)

---

## 9. Overall Goal

To demonstrate:
- Backend correctness
- Graph reasoning
- Clean frontend integration
- Bonus feature implementation

This project is intentionally built to reflect **real-world SDE internship expectations**.
