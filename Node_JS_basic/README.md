# NodeJS Basics

Introduction to back-end JavaScript with Node.js and Express.

## Learning objectives

- Run JavaScript using Node.js
- Use Node.js modules
- Use a specific Node.js module to read files
- Use `process` to access command line arguments and the environment
- Create a small HTTP server using Node.js
- Create a small HTTP server using Express.js
- Create advanced routes with Express.js
- Use ES6 with Node.js with Babel-node
- Use Nodemon to develop faster

## Requirements

- Ubuntu 20.04 LTS, Node.js 20.x.x
- All files end with a new line
- Code uses the `.js` extension
- Code is tested with `npm run test` and linted with ESLint
- Functions/classes are exported with `module.exports = myFunction;` (tasks 0 to 7)
- Task 8 uses ES6 `import` / `export` through Babel

## Setup

```bash
npm install
```

## Tasks

| # | Task | File(s) |
|---|------|---------|
| 0 | Executing basic javascript with Node JS | `0-console.js` |
| 1 | Using Process stdin | `1-stdin.js` |
| 2 | Reading a file synchronously with Node JS | `2-read_file.js` |
| 3 | Reading a file asynchronously with Node JS | `3-read_file_async.js` |
| 4 | Create a small HTTP server using Node's HTTP module | `4-http.js` |
| 5 | Create a more complex HTTP server using Node's HTTP module | `5-http.js` |
| 6 | Create a small HTTP server using Express | `6-http_express.js` |
| 7 | Create a more complex HTTP server using Express | `7-http_express.js` |
| 8 | Organize a complex HTTP server using Express | `full_server/` |

## Task 8 structure

```
full_server/
├── server.js                       # Creates the Express app and listens on port 1245
├── utils.js                        # readDatabase: reads the CSV file asynchronously
├── routes/
│   └── index.js                    # Links each route to its controller
└── controllers/
    ├── AppController.js            # GET /
    └── StudentsController.js       # GET /students and GET /students/:major
```

Run the server:

```bash
npm run dev
```

## Author

Thomas Corbel - [Corbel99](https://github.com/Corbel99)
