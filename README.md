# Warraq

[Live demo](https://warraq-blond.vercel.app) · Sign-in and reader features require a configured MongoDB connection.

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

## Technology

React 18, React Router and Redux Toolkit handle navigation and state. Axios calls an Express API running on Node.js. Mongoose stores readers, posts, messages and images in MongoDB. Authentication uses bcrypt and signed JWTs.

## Run locally

Install Node.js 22 or 24 and start MongoDB. From the project root, run these commands in PowerShell.

~~~powershell
cd backend
npm ci
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
~~~

Paste the generated value into SECRET_KEY in backend/.env. Set localdb to a dedicated local database, for example mongodb://127.0.0.1:27017/warraq_demo. Leave email settings empty to skip test emails.

Run npm start in backend. In a second terminal from the root, run the following commands.

~~~powershell
cd frontend
npm ci
npm start
~~~

Open [Warraq locally](http://localhost:3000) and register. The API listens on port 4000. Windows users can also use run.bat after configuration.

**Optional demo data** — Running npm run seed in backend deletes existing reader and activity records in the configured local Warraq database. Use only a disposable database. The sample login is nour@test.com with password 123456.

## Deploy to Vercel

Import the repository at its root with the Other preset. The included vercel.json builds frontend/build and routes /api requests to api/index.js. Run npm run build --prefix frontend locally to check the production bundle.

Configure MONGODB_URI for a hosted MongoDB database accessible to the function and SECRET_KEY with a fresh random value in Vercel project settings. Keep these server variables private. Redeploy after changing them. Register new users on the deployed site. Local demo accounts are separate.

Check registration, login, profile image upload, post creation and editing, likes, comments, search, shelf changes, notifications and chat with a second account. Reload a profile URL and check that the page and images persist. Delete the test post and sign out.

## Limitations

Uploads accept PNG, JPEG and WebP up to 2 MiB. Uploaded images are accessible by URL and remain in MongoDB after their post is deleted. Welcome messages use an optional Ethereal test inbox. The development server can report Webpack output-path warnings.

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


