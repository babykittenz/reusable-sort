import {faker} from '@faker-js/faker';

class Sorter{
    constructor(public collection: number[]){}

    sort(): void{
        const collection = this.collection;

        console.log(collection) ;
    }
}

const sorter = new Sorter(faker.helpers.arrayElements(
    Array.from({length:100}, () => faker.number.int({min:1, max:1000})),
    20
));

console.log(sorter.sort()); 