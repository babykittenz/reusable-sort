"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const faker_1 = require("@faker-js/faker");
class Sorter {
    constructor(collection) {
        this.collection = collection;
    }
    sort() {
        const collection = this.collection;
        console.log(collection);
    }
}
const sorter = new Sorter(faker_1.faker.helpers.arrayElements(Array.from({ length: 100 }, () => faker_1.faker.number.int({ min: 1, max: 1000 })), 20));
console.log(sorter.sort());
