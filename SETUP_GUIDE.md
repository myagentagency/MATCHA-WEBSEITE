# Kencho Matcha Project Setup Guide

It appears your current terminal session cannot find `node` or `npm`, which is why you are seeing many "Cannot find module" errors in the code editor. The code itself is correct, but the editor needs the dependencies installed to understand the types (like React, Framer Motion, etc.).

## 1. Install Node.js
If you haven't installed Node.js, download it from [nodejs.org](https://nodejs.org/).
If you have it installed but the command fails, you might need to add it to your PATH or restart your terminal.

## 2. Install Dependencies
Once `npm` is working, run this in your project folder:
```bash
npm install
```
This will download `react`, `framer-motion`, `tailwindcss`, and other tools. **This will fix the red errors in your file.**

## 3. Run the Project
To start the local server:
```bash
npm run dev
```

## 4. Troubleshooting "Missing Modules"
If you still see errors like `Cannot find module 'react'`, try reloading your VS Code window:
- Press `Cmd + Shift + P`
- Type `Developer: Reload Window` and press Enter.
