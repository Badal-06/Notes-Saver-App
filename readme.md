# 📝 Notes Saver App

A simple and efficient **Notes Saver Application** built with **React** and **Redux Toolkit** that allows users to create, view, search, copy, share, and delete notes. All notes are stored in **localStorage**, so your data stays safe even after refreshing the page.

---

## 🚀 Features

- ➕ Create new notes  
- 👀 View saved notes  
- 🔍 Search notes by title  
- ✏️ Edit existing notes  
- 🗑️ Delete notes  
- 📋 Copy note content to clipboard  
- 🔗 Share notes using Web Share API  
- 💾 Persistent storage using `localStorage`  
- ⚡ Fast and responsive UI  

## UI Screenshots

### Dashboard

![Papertrail dashboard with the note editor and recent notes](./screenshots/dashboard-desktop.png)

### Notes collection

![Papertrail notes collection with search and note actions](./screenshots/collection-desktop.png)

---

## 🛠️ Tech Stack

- **React**
- **Redux Toolkit**
- **React Router**
- **TypeScript**
- **Tailwind CSS**
- **React Hot Toast**
- **LocalStorage API**

---

## 📂 Project Structure

```text
Notes-Saver-App/
│
├── src/
│   ├── components/
│   │   ├── Paste.jsx
│   │   ├── ViewPaste.jsx
│   │
│   ├── redux/
│   │   └── pasteSlice.ts
│   │
│   ├── App.jsx
│   ├── main.jsx
│
├── public/
├── package.json
└── README.md
```

---

## 🧑‍💻 Installation & Setup
1. Clone the repository
    ```bash
    git clone https://github.com/Badal-06/Notes-Saver-App.git
    ```
2. Navigate to the project directory
    ```bash
    cd Notes-Saver-App
    ```
3. Install dependencies
    ```bash
    npm install
    ```
4. Start the development server
    ```bash
    npm run dev
    ```

## Deploying to GitHub Pages

1. In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
2. Push changes to `main`. The workflow at `.github/workflows/deploy.yml` builds the Vite app from `Note-Saver/` and deploys its `dist/` folder.
3. After the workflow succeeds, visit [https://badal-06.github.io/Notes-Saver-App/](https://badal-06.github.io/Notes-Saver-App/).

The app uses browser-local storage, so notes are saved per browser and are not synced between devices.

---

## 📌 Future Improvements
- User authentication
- Cloud database support (Firebase / MongoDB)
- Categories & tags for notes
- Dark / Light mode
- Export notes as PDF

---

## 🤝 Contributing
Contributions are welcome!
Feel free to fork the repository and submit a pull request.

---

## 👨‍💻 Author
**Badal Panwar**
- GitHub: [Badal-06](https://github.com/Badal-06)   

---

<div align="center">

### ⭐ If you find this repository helpful, please consider giving it a star! ⭐

**Happy Coding!** 🚀

</div>