# Career Assistant

A React app where each user can create an account, paste a (fictional) resume,
get an AI analysis and manage the analyses they choose to save.

## Features

- Register, login and logout with Firebase Authentication (email and password)
- Three analysis types: Resume Review, Strengths and Weaknesses, Interview Preparation
- Save an analysis to a personal history in Cloud Firestore
- List, open, rename and delete saved analyses
- Private routes: Analyze Resume, History and History Details

## Tech stack

- React + Vite, React Router, Context API
- Firebase Authentication and Cloud Firestore
- DeepSeek API (provider: DeepSeek, model: `deepseek-flash`), called with `fetch` from the browser

## Getting started

1. Clone the repository and install dependencies:

   ```bash
   npm install
   ```

2. Create a Firebase project (or use the one provided by the instructor):
   - Authentication → Sign-in method → enable Email/Password
   - Create a Firestore database (Standard, `(default)`, Production mode)
   - Register a Web app and paste its `firebaseConfig` into `src/services/firebase.js`
   - Firestore → Rules: publish the rules below

3. Create a `.env.local` file in the project root (it is ignored by Git):

   ```
   VITE_DEEPSEEK_API_KEY=your_key_here
   ```

   Never commit a real key. Restart the dev server after changing this file.

4. Start the app:

   ```bash
   npm run dev
   ```

## Firestore rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /history/{historyId} {
      function signedIn() {
        return request.auth != null;
      }
      function ownsDocument() {
        return signedIn() && resource.data.uid == request.auth.uid;
      }
      allow create: if signedIn() && request.resource.data.uid == request.auth.uid;
      allow get, list, delete: if ownsDocument();
      allow update: if ownsDocument()
        && request.resource.data.uid == resource.data.uid;
    }
    match /users/{userId} {
      allow get, create, update, delete: if request.auth != null
        && request.auth.uid == userId;
    }
  }
}
```

## API key exposure (important)

Vite includes every `VITE_*` variable in the JavaScript sent to the browser.
Even though `.env.local` stays out of Git, the key is visible in the built code
and in the `Authorization` header of the request in the browser dev tools.
Anyone who copies it can use the account balance. The Firebase login protects
the app session, not the key.

This setup is for local demonstration only. Do not deploy it publicly.
With a backend, the browser would call the application's own server and only
the server would hold the DeepSeek key.

## Project structure

```
src/
  components/   Navbar, Loader, ErrorMessage, ResumeForm, AnalysisTypeSelect,
                AnalysisResultBox, HistoryList, HistoryItemCard
  context/      AuthContext, AuthProvider, useAuth
  pages/        HomePage, RegisterPage, LoginPage, AnalyzeResumePage,
                HistoryPage, HistoryDetailsPage
  routes/       ProtectedRoute
  services/     firebase, authService, deepseekService, historyService
```

## Manual test checklist

- Account: valid and invalid registration, login, logout, page refresh keeps the session, private routes redirect to login without a session
- Analysis: empty input, button disabled while waiting, three analysis types, recoverable failure (remove the key, send, restore it)
- History: empty list, save, open by ID, rename, delete; an unsaved analysis does not appear in the list
- Isolation with two accounts: account A cannot read, edit or delete B's records, cannot create a record with B's `uid`, and `/history/<B's id>` shows "Record unavailable"
