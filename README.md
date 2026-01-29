# Weather & Travel Planner

A full-stack web application designed to help users plan their trips based on optimal weather conditions. It provides real-time weather data, travel suitability recommendations, and allows users to save their favorite destinations.

![Weather Travel Planner](./frontend/public/vite.svg)

## Features

- **Weather Search**: Get current weather, 5-day forecast, and detailed metrics (temperature, humidity, wind speed) for any city worldwide.
- **Travel Recommendations**: Automatically analyzes weather conditions to recommend the best days for travel.
- **Favorite Cities**: Save your favorite destinations for quick access.
    - **Deep Linking**: Click on a favorite city to instantly view its weather details on the dashboard.
- **Bilingual Support**: Fully localized in **English** and **Japanese** with instant language switching.
- **Responsive Design**: Modern, glassmorphism-inspired UI built with Tailwind CSS.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide React (Icons), Axios
- **Backend**: Node.js, Express.js
- **Database**: MySQL (via XAMPP)
- **API**: OpenWeatherMap API

## Prerequisites

- Node.js (v14 or higher)
- XAMPP (for MySQL database)
- OpenWeatherMap API Key

## Setup Instructions

### 1. Database Setup
1.  Start **MySQL** from the XAMPP Control Panel.
2.  Import the `backend/database.sql` file into your MySQL database to create the `weather_travel_db` and necessary tables.
    - You can use phpMyAdmin or the mysql command line.
3.  Ensure a test user exists (ID: 1) for the favorites feature.

### 2. Backend Setup
1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure environment variables in `.env`:
    ```env
    PORT=5001
    DB_HOST=localhost
    DB_USER=root
    DB_PASSWORD=
    DB_NAME=weather_travel_db
    OPENWEATHER_API_KEY=your_openweather_api_key
    ```
4.  Start the server:
    ```bash
    npm run dev
    ```
    The backend will run on `http://localhost:5001`.

### 3. Frontend Setup
1.  Navigate to the frontend directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open `http://localhost:5173` in your browser.

## License

This project is licensed under the MIT License.
