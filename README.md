# User Directory

A small web app for creating user accounts and viewing the registered members. It uses Express for the API, PostgreSQL for storage, and bcrypt to hash passwords.

## Requirements

- Node.js 18 or newer
- PostgreSQL

## Run locally

1. Create a PostgreSQL database:

   ```sql
   CREATE DATABASE user_directory;
   ```

2. Install the dependencies:

   ```powershell
   npm install
   ```

3. Copy `.env.example` to `.env` and set `DATABASE_URL` to your PostgreSQL connection string.

4. Start the app:

   ```powershell
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000).

The app creates the `users` table on startup. Passwords are stored as bcrypt hashes and are never included in the directory API response. The directory is public and shows each member's name and email address.

## Run from VS Code

1. Open this project folder in VS Code.
2. Run the **Install dependencies** task once (`Terminal` → `Run Task...`).
3. Copy `.env.example` to `.env` and set `DATABASE_URL` to your PostgreSQL connection string.
4. When you open the project folder, VS Code starts the server and opens the app in your browser. Allow automatic tasks if VS Code asks.

Alternatively, press **F5** with **Run User Directory** selected in the Run and Debug panel, or run the **Start User Directory** task.

The VS Code tasks and debugger use the standard Windows Node.js installation at `%ProgramFiles%\nodejs`. If Node.js is installed elsewhere, update the executable paths in `.vscode/tasks.json` and `.vscode/launch.json`.
