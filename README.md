# COMP 3133 - Lab 07

This repository contains the complete solution for Lab 07, divided into two main exercises:
- **Exercise 1 & 2**: Express Generator Application handling HTTP POST requests.
- **Exercise 3**: Initialized Angular CLI Application updating and rendering a custom title.

## Folder Structure

```
Lab07_<StudentID>/                 # (Base folder you will zip/upload)
├── exercise-1/                    # Express Backend
│   └── myapp/                     # Express Generator Application root
│       ├── routes/users.js        # POST route and body-parser configured here
│       └── package.json           
└── exercise-2/                    # Angular Frontend
    └── my-app/                    # Angular CLI Application root
        ├── src/app/app.ts         # Component where title is defined (app.component.ts logic)
        ├── src/app/app.html       # HTML rendering the title and description
        └── package.json           
```

## Terminal Commands Used

Here are the exact commands used to generate this project from scratch:

**Part 1: Setup Express Application (exercise-1)**
```bash
# 1. Create exercise 1 folder
mkdir exercise-1
cd exercise-1

# 2. Generate Express App using Pug views
npx express-generator myapp --view=pug

# 3. Install base dependencies and body-parser
cd myapp
npm install
npm install body-parser

# 4. Start the Express App
npm start
```

**Part 2: Setup Angular Application (exercise-2)**
```bash
# 1. Create exercise 2 folder
mkdir exercise-2
cd exercise-2

# 2. Install Angular CLI globally (if not installed)
npm install -g @angular/cli

# 3. Create fresh Angular application
ng new my-app --defaults=true

# 4. Start the Angular Dev Server
cd my-app
ng serve
```

---

## Final Submission Checklist

- [x] **Express Backend**: App is scaffolded using `express-generator` (`--view=pug`).
- [x] **Express Backend**: `body-parser` is installed and applied.
- [x] **Express Backend**: `POST /users` endpoint is complete, logs `req.body` to the terminal, and returns `"POST received!"`.
- [x] **Angular Frontend**: App is fully generated via Angular CLI in `exercise-2/my-app`.
- [x] **Angular Frontend**: Angular root component title updated to `COMP 3133 - Lab 07 Angular App`.
- [x] **Angular Frontend**: Browser UI clean-up to prominently display the `{{ title }}` and lab description.
- [ ] **Screenshots taken** (See the list below).
- [ ] **Rename Root Folder**: Ensure your root folder format is exactly `Lab07_<YourStudentID>`.
- [ ] **Zip code/Push to GitHub**: Lab is ready!

## Required Screenshots 📸

The professor will need to see proof that your apps are working. Please make sure to take these screenshots:

1. **Express Server Terminal & Postman:**
   - A screenshot of **Postman** successfully sending a `POST` request to `http://localhost:3000/users` with a JSON body and receiving `POST received!`.
   - Ensure the same screenshot captures your **VS Code Terminal** printing the body object natively to the console.

2. **Angular Application Browser:**
   - A screenshot of your browser open to `http://localhost:4200/` clearly showing **"COMP 3133 - Lab 07 Angular App"** and "My first Angular application for Lab 07" rendered on the page.

3. *(Optional)* **Folder Structure:**
   - A screenshot showing your VS Code file explorer structurally dividing `exercise-1/myapp` and `exercise-2/my-app` just to be safe.
