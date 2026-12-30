# EduCourses

Browse sample courses by interest, from web development to personal development. The React catalog runs independently of the student-record API, so you can explore the interface without setting up MongoDB.

## Start the catalog

Install Node.js and npm, then run these commands from a terminal.

```sh
git clone https://github.com/RanjithJeelagaa/EduCourses.git
cd EduCourses/frontend/myapp
npm install
npm start
```

Open the URL printed by the development server. The React app lives in [frontend/myapp](frontend/myapp), one level below the outer frontend directory.

## Explore the interface

| Route | What to try |
| --- | --- |
| [`/services`](frontend/myapp/src/pages/services.js) | Select **Tech** to find Web Development and Data Science. Compare Creative, Health, Market and Personal Development, then reset with **All**. |
| [`/course/:courseName`](frontend/myapp/src/pages/course.js) | Inspect the course page template and its sample MERN content. |
| [`/form`](frontend/myapp/src/pages/form.js) | Explore the login interface using fictional details only. The form logs input to the browser console. |
| [`/about` and `/contact`](frontend/myapp/src/App.js) | Follow the routes to the team and contact pages. |

## Student records API

[The Express server](backend/Server.js) uses Mongoose for record storage. It defines `GET` and `POST` on `/users` and `PUT` and `DELETE` on `/users/:id`. Creating a record requires `fullName`, `rollNumber` and `email`.

The login UI is a prototype. It does not authenticate users against this API. For local backend work, replace the database connection with your own development configuration before starting the server. Both development servers can use port 3000, so choose a different frontend port when running them together.

## Development priorities

- Connect the course page to the selected catalog entry.
- Replace console logging with a real authentication flow.
- Add access controls and validation before storing any real student information.
