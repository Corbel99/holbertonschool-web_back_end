# ES6 Promises

This project covers **asynchronous JavaScript**: Promises, the `then`, `catch` and `finally` methods, the static methods of the `Promise` object, `async` / `await`, and error handling with `throw` / `try...catch`.

## Learning Objectives

- Promises (how, why, and what)
- How to use the `then`, `resolve`, `catch` methods
- How to use every method of the Promise object
- Throw / Try
- The await operator
- How to use an `async` function

## Requirements

- Ubuntu 20.04 LTS, `node 20.x.x`, `npm 9.x.x`
- All files end with a new line
- Code uses the `.js` extension
- Code is tested with **Jest** (`npm run test`) and analyzed with **ESLint**
- All functions must be exported

## Setup

```bash
npm install
```

## Usage

```bash
npm run dev <file>.js     # run a file with Babel
npm run lint <file>.js    # check code style with ESLint
npm run full-test         # lint + tests
```

## Tasks

| # | Task | File | Description |
|---|------|------|-------------|
| 0 | Keep every promise you make and only make promises you can keep | `0-promise.js` | Returns a Promise from `getResponseFromAPI` |
| 1 | Don't make a promise...if you know you can't keep it | `1-promise.js` | Resolves or rejects a Promise depending on a boolean |
| 2 | Catch me if you can! | `2-then.js` | Handles a Promise with `then`, `catch` and `finally` |
| 3 | Handle multiple successful promises | `3-all.js` | Combines `uploadPhoto` and `createUser` with `Promise.all` |
| 4 | Simple promise | `4-user-promise.js` | Returns a resolved Promise with a user object |
| 5 | Reject the promises | `5-photo-reject.js` | Returns a rejected Promise with an error |
| 6 | Handle multiple promises | `6-final-user.js` | Waits for several Promises with `Promise.allSettled` |
| 7 | Load balancer | `7-load_balancer.js` | Returns the fastest Promise with `Promise.race` |
| 8 | Throw an error | `8-try.js` | Throws an error when dividing by zero |
| 9 | Throw error / try catch | `9-try.js` | Runs a function inside `try...catch` and records the result |

## Author

Thomas Corbel - [Corbel99](https://github.com/Corbel99)
