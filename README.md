# ReckonAI - User Information Viewer App

A simple full-stack React + Express application that allows browsing and viewing detailed information about users.
The express server feeds the frontend with a list of users and handles pagination and search logic.
The frontend displays the user list with a mobile first approach responsive design.

---

SETUP
1- Clone the repository:
git clone https://github.com/daviddrtds/interviewExercise.git

2- Install dependencies:
-Frontend
on main directory:

# npm install

-Backend
from main directory:

# cd backend

# npm install

3- Run the project:
I've created a concurrently script for comodity.
This will start both the backend and the frontend in a single terminal.
Please run this on the main directory:

# npm run start:all

If you want to test empty data or “no users” scenarios, you can start just the frontend without the backend for example:
-Frontend
on main directory:

# npm run dev
