# ✨ Takdo – Your Todo App

A modern, responsive Todo application built with **React, TypeScript, and Tailwind CSS**. Takdo helps you organize your daily tasks with a clean interface, simple task management, and light and dark themes.

🔗 **Live Demo:** [https://takdo.netlify.app/](https://takdo.netlify.app/)

## 📸 Screenshots

## 📸 Screenshots

|                                      Home – Light Mode                                       |                                      Dark Mode                                      |
| :------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------: |
| <img src="./docs/screenshots/homepage.png" alt="Takdo homepage in light mode" width="400" /> | <img src="./docs/screenshots/dark-mode.png" alt="Takdo in dark mode" width="400" /> |

|                                     Mobile View                                      |
| :----------------------------------------------------------------------------------: |
| <img src="./docs/screenshots/mobile-view.png" alt="Takdo mobile view" width="300" /> |

## ✨ Features

- **Task Management:** Add, edit, delete, and complete tasks.
- **Task Filtering:** Filter tasks by All, Active, and Completed.
- **Persistent Storage:** Tasks and theme preference are saved in localStorage, so they survive a page refresh (data stays in your browser and isn't synced across devices).
- **Theme Toggle:** Switch between light and dark modes.
- **Responsive Design:** Works across desktop, tablet, and mobile screens.

## 🛠️ Tech Stack

- **React** – UI development
- **TypeScript** – Static typing
- **Vite** – Development server and build tool
- **Tailwind CSS** – Styling
- **Context API** – Shared application state
- **Heroicons** – Icons
- **localStorage** – Client-side data persistence

## 🚀 Getting Started

Follow these steps to run Takdo locally.

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/sbounsiar/takdo
   ```

2. Navigate to the project directory:

   ```bash
   cd takdo
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Build for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```text
src/
├── components/
├── contexts/
├── hooks/
├── App.tsx
├── main.tsx
└── index.css
```

## 📌 Future Improvements

- Add task due dates and priorities.
- Email or browser reminders for upcoming tasks.
- Improve keyboard accessibility.

## 📄 License

This project is available under the MIT License. See the [LICENSE](./LICENSE) file for details.
