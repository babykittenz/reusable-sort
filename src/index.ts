import { faker } from "@faker-js/faker";
import { NumbersCollection } from "./NumbersCollection.js";
import { CharactersCollection } from "./CharactersCollection.js";
import { Sorter } from "./Sorter.js";

let numbersCollection = new NumbersCollection(
  faker.helpers.arrayElements(
    Array.from({ length: 100 }, () => faker.number.int({ min: 1, max: 1000 })),
    20,
  ),
);
let charactersCollection = new CharactersCollection(
  faker.string.alphanumeric(20),
);
const numbersSorter = new Sorter(numbersCollection);
const stringSorter = new Sorter(charactersCollection);

numbersSorter.sort();
stringSorter.sort();
