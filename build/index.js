"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const faker_1 = require("@faker-js/faker");
const NumbersCollection_js_1 = require("./NumbersCollection.js");
const Sorter_js_1 = require("./Sorter.js");
let numbersCollection = new NumbersCollection_js_1.NumbersCollection(faker_1.faker.helpers.arrayElements(Array.from({ length: 100 }, () => faker_1.faker.number.int({ min: 1, max: 1000 })), 20));
const sorter = new Sorter_js_1.Sorter(numbersCollection);
sorter.sort();
