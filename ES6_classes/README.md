# ES6 Classes

This project covers **classes in JavaScript (ES6)**: how to define them, add methods, use static methods, extend a class from another, and use metaprogramming with symbols.

## Learning Objectives

- How to define a Class
- How to add methods to a class
- Why and how to add a static method to a class
- How to extend a class from another
- Metaprogramming and symbols

## Requirements

- Ubuntu 20.04 LTS, `node 20.x.x`, `npm 9.x.x`
- All files end with a new line
- Code uses the `.js` extension
- Code is tested with **Jest** (`npm run test`) and analyzed with **ESLint**
- The whole project can be checked with `npm run full-test`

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
| 0 | You used to attend a place like this at some point | `0-classroom.js` | `ClassRoom` class storing `maxStudentsSize` in `_maxStudentsSize` |
| 1 | Let's make some classrooms | `1-make_classrooms.js` | `initializeRooms` returns 3 `ClassRoom` objects (sizes 19, 20, 34) |
| 2 | A Course, Getters, and Setters | `2-hbtn_course.js` | `HolbertonCourse` class with type checks, getters and setters |
| 3 | Methods, static methods, computed methods names..... MONEY | `3-currency.js` | `Currency` class with getters, setters and `displayFullCurrency` |
| 4 | Pricing | `4-pricing.js` | `Pricing` class with `displayFullPrice` and the static method `convertPrice` |
| 5 | A Building | `5-building.js` | Abstract `Building` class forcing subclasses to implement `evacuationWarningMessage` |
| 6 | Inheritance | `6-sky_high.js` | `SkyHighBuilding` extends `Building` and overrides `evacuationWarningMessage` |
| 7 | Airport | `7-airport.js` | `Airport` class whose default string description is its code |
| 8 | Primitive - Holberton Class | `8-hbtn_class.js` | `HolbertonClass` returning its size as a Number and its location as a String |
| 9 | Hoisting | `9-hoisting.js` | Fixes a broken file so that classes are defined before being used |
| 10 | Vroom | `10-car.js` | `Car` class with a `cloneCar` method using symbols |

## Author

Thomas Corbel - [Corbel99](https://github.com/Corbel99)
