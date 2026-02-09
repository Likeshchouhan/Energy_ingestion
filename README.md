This project is a backend service to track vehicle energy usage by mapping vehicles to meters and storing meter readings over time.

What I Built

Created APIs to store and fetch meter history

Designed mapping between vehicles and meters

Connected PostgreSQL database with the backend

Tested queries to fetch vehicle-wise energy consumption

How to Run the Server
npm install
npm run start:dev

Server will run at:

http://localhost:3000

How to Connect Database

Create PostgreSQL database:

CREATE DATABASE projectdb;

direct add Database name and password in database.module.ts file and use them.
OR
Add .env file:
DATABASE_URL=postgres://postgres:postgres@localhost:5432/db


Server will auto-connect on startup.

Why This Project

I built this to understand real-world backend data relationships and improve my PostgreSQL + API design skills.
