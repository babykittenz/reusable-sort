import { faker } from "@faker-js/faker";
import { NumbersCollection } from "./NumbersCollection.js";
import { Sorter } from "./Sorter.js";

let numbersCollection = new NumbersCollection(
  faker.helpers.arrayElements(
    Array.from({ length: 100 }, () => faker.number.int({ min: 1, max: 1000 })),
    20,
  ),
);

const sorter = new Sorter(numbersCollection);

sorter.sort();
