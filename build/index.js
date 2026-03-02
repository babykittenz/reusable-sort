"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const faker_1 = require("@faker-js/faker");
class Sorter {
    // adding public before the parameter automatically creates a class property and assigns the value to it
    // same as writing:
    // collection: number[];
    //
    // constructor(collection: number[]){
    //     this.collection = collection;
    // }
    constructor(collection) {
        this.collection = collection;
    }
    sort() {
        const collection = this.collection;
        const { length } = collection;
        for (let i = 0; i < length; i++) {
            for (let j = 0; j < length - i - 1; j++) {
                if (this.collection instanceof Array) {
                    // this is bad practice it's better to use abstract classes or interfaces
                    if (this.collection[j] > this.collection[j + 1]) {
                        const leftHand = this.collection[j];
                        const rightHand = this.collection[j + 1];
                        // we cannot reassign to this.collection directly because it is either a string or an array
                        this.collection[j] = rightHand;
                        this.collection[j + 1] = leftHand;
                    }
                }
            }
        }
        console.log(this.collection);
    }
}
const sorter = new Sorter(faker_1.faker.helpers.arrayElements(Array.from({ length: 100 }, () => faker_1.faker.number.int({ min: 1, max: 1000 })), 20));
sorter.sort();
