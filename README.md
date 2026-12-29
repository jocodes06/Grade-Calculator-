# Grade Calculator

A web app for managing grades and automatically calculating your average, weighted by credits. Available in Romanian and English.

![Grade Calculator](src/assets/home.png)

## Tech Stack
React, Tailwind CSS, i18next, localStorage

## Requirements
- [Node.js](https://nodejs.org) 
- [Git](https://git-scm.com)

## Installation and Running

1. Clone the project:
   ```bash
    git clone https://github.com/jocodes06/Grade-Calculator-.git
   ```
2. Go into the folder:
   ```bash
   cd Grade-Calculator-
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the app:
   ```bash
   npm run dev
   ```
5. Open the address shown in the terminal (usually `http://localhost:5173`).

6. Run unit tests (Vitest):
   ```bash
   npm test
   ```

## Usage
1. Enter the subject name (3-50 characters).
2. Enter the grade (1-10).
3. Enter the credits (2-7).
4. Click "Add".

Switch the language with the RO / EN buttons at the top right. Data is saved in the browser (localStorage).

