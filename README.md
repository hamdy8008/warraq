# Warraq

A full-stack social media app for book readers. Built with React, Redux Toolkit, Node.js, Express and MongoDB.

## Features

- Register and login with JWT, passwords hashed with bcrypt, welcome email with Nodemailer
- Posts of 3 kinds: review (with stars), quote and question. Create, edit, delete, image upload
- Feed with pagination ("Load more") and a filter by kind
- Like (optimistic update) and comments
- Profile page with edit, and a personal book shelf: reading, want to read, finished
- Chats between two users
- Notifications for likes, comments and messages, with an unread badge
- Search in users, posts and tags
- Dark mode saved in localStorage, responsive design

## How to run

You need Node.js and MongoDB running on your computer.

1. Backend: open a terminal in the `backend` folder

```
npm install
copy .env.example .env
npm run seed
npm start
```

Open `.env` and change `SECRET_KEY`. `npm run seed` adds test data, and it **deletes** any old data in the `warraq` database.

2. Frontend: open another terminal in the `frontend` folder

```
npm install
npm start
```

On Windows, after creating `.env`, you can double click `run.bat` instead of the other commands. It does the same steps.

3. Open http://localhost:3000 and login with `nour@test.com` and password `123456` (also `karim@test.com` and `salma@test.com`).

To test the welcome email, create a free account on https://ethereal.email and put its username and password in `EMAIL_USER` and `EMAIL_PASS`.

## API

All routes except `/auth` need the header `Authorization: Bearer <token>`.

| Method | URL | What it does |
| --- | --- | --- |
| POST | /auth/register, /auth/login | create account, login |
| GET, PUT | /users/me | my data, edit my profile |
| GET | /users/:id | data of a user |
| GET | /posts?page=1&kind=review&tag=novel&user=ID | feed with filters |
| POST | /posts | create a post |
| GET, PUT, DELETE | /posts/:id | read, edit, delete |
| PATCH | /posts/:id/like | like or unlike |
| GET, POST | /posts/:id/comments | read or add comments |
| GET | /shelf/:userId | books of a user |
| POST | /shelf | add a book |
| PATCH, DELETE | /shelf/:id | move or remove a book |
| GET | /search?q=word | search |
| GET | /notifications | my notifications |
| PATCH | /notifications/:id/read, /notifications/read-all | mark as read |
| GET, POST | /chats | my chats, open a chat |
| GET, POST | /chats/:id/messages | read or send messages |
