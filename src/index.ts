import {faker} from '@faker-js/faker';

class Sorter{
    constructor(public collection: number[]){}

    sort(): void{
        const collection = this.collection;

        const { length } = collection;

        for(let i = 0; i < length; i++){
            for (let j = 0; j < length - i - 1; j++){
                if(this.collection[j] > this.collection[j + 1]){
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

const sorter = new Sorter(faker.helpers.arrayElements(
    Array.from({length:100}, () => faker.number.int({min:1, max:1000})),
    20
));

sorter.sort();