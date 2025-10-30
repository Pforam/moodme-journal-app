# MoodME - Mood Journal & Analysis App

This is a MERN stack mini-project for my 5th Semester B.Tech (CSE) at GSFC University. It's a full-stack web application that allows users to register, log in, track their daily moods, and view analytics about their emotional trends.

## Features
* Secure user registration and login (JWT Authentication)
* Dynamic dashboard (different view for new vs. returning users)
* Add Entry page with emoji mood selection and activity tags
* Past Entries page with filtering by date (Week, Month, Year)
* Insights page with a dynamic Mood Calendar, Sentiment Analysis, and Word Cloud
* Profile page to update user info and export data as JSON

## Tech Stack
* **Frontend:** React (with Vite) and CSS Modules
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (using Mongoose)
* **Libraries:** Axios, react-router-dom, react-calendar, chart.js

## How to Run This Project Locally

1.  **Clone the repository.**
2.  **Backend Setup:**
    * `cd server`
    * `npm install`
    * Create a `.env` file in the `/server` folder and add your variables:
        ```
        MONGO_URI=your_mongodb_connection_string
        JWT_SECRET=your_jwt_secret_key
        ```
    * `node servers.js`
3.  **Frontend Setup:**
    * Open a new terminal.
    * `cd client`
    * `npm install`
    * `npm run dev`