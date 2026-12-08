# ES6 Basics

This project introduces the main features of **ECMAScript 6 (ES2015)**, the version of JavaScript that modernized the language.

## Learning Objectives

- What ES6 is
- New features introduced in ES6
- The difference between a constant and a variable
- Block-scoped variables
- Arrow functions and function parameters default to them
- Rest and spread function parameters
- String templating in ES6
- Object creation and their properties in ES6
- Iterators and for-of loops

## Requirements

- Ubuntu 20.04 LTS, `node 20.x.x`, `npm 9.x.x`
- All files end with a new line
- Code uses the `.js` extension
- Code is tested with **Jest** and analyzed with **ESLint**
- All functions must be exported

## Setup

```bash
npm install
```

## Usage

```bash
npm run dev <file>.js     # run a file with Babel
npm run lint <file>.js    # check code style with ESLint
```

## Tasks

| # | Task | File | Description |
|---|------|------|-------------|
| 0 | Const or let? | `0-constants.js` | Uses `const` for values that never change and `let` for reassigned ones |
| 1 | Block Scope | `1-block-scoped.js` | Uses block-scoped `const` so variables are not overwritten inside a block |
| 2 | Arrow functions | `2-arrow.js` | Rewrites a method as an arrow function, removing the `self = this` workaround |
| 3 | Parameter defaults | `3-default-parameter.js` | Uses default parameter values instead of `undefined` checks |
| 4 | Rest parameter syntax | `4-rest-parameter.js` | Returns the number of arguments using the rest parameter |
| 5 | Spread syntax | `5-spread-operator.js` | Concatenates two arrays and the characters of a string with spread |
| 6 | Template literals | `6-string-interpolation.js` | Builds a sentence with a template literal |
| 7 | Property value shorthand | `7-getBudgetObject.js` | Creates an object with the property value shorthand |
| 8 | Computed property names | `8-getBudgetCurrentYear.js` | Creates an object with computed keys including the current year |
| 9 | ES6 method properties | `9-getFullBudget.js` | Uses the ES6 method syntax inside an object |
| 10 | For...of loops | `10-loops.js` | Prepends a string to each array value with a `for...of` loop |
| 11 | Iterator | `11-createEmployeesObject.js` | Returns an object mapping a department to its employees |
| 12 | Report object | `12-createReportObject.js` | Returns a report object with all employees and a method counting departments |

## Author

Thomas Corbel - [Corbel99](https://github.com/Corbel99)
