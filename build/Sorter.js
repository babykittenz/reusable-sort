"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sorter = void 0;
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
        const { length } = this.collection;
        for (let i = 0; i < length; i++) {
            for (let j = 0; j < length - i - 1; j++) {
                if (this.collection.compare(j, j + 1)) {
                    this.collection.swap(j, j + 1);
                }
            }
        }
        console.log(this.collection);
    }
}
exports.Sorter = Sorter;
