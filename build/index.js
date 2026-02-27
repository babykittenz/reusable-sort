"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const faker_1 = require("@faker-js/faker");
class Sorter {
    constructor(collection) {
        this.collection = collection;
    }
    sort() {
        const collection = this.collection;
        const { length } = collection;
        for (let i = 0; i < length; i++) {
            for (let j = 0; j < length - i - 1; j++) {
                if (this.collection[j] > this.collection[j + 1]) {
                    const leftHand = this.collection[j];
                    const rightHand = this.collection[j + 1];
                    this.collection[j] = rightHand;
                    this.collection[j + 1] = leftHand;
                }
            }
        }
        console.log(this.collection);
    }
}
const sorter = new Sorter(faker_1.faker.helpers.arrayElements(Array.from({ length: 100 }, () => faker_1.faker.number.int({ min: 1, max: 1000 })), 20));
sorter.sort();
