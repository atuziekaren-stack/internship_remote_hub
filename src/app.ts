// interfaces
interface IsPerson{
  name: string;
  age: number;
  speak(a: string): void;
  spend(a: number): number;

}
const me: IsPerson = {
  name: 'Karen',
  age: 30,
  speak(text: string): void{
    console.log(text);
  },
  spend(amount: number): number{
    console.log('I spent', amount);
    return amount;
  },

};
const greetPerson =( person: IsPerson)=>{
  console.log('hello', person.name);
}
greetPerson(me);
console.log(me);
import {Invoice} from'./classes/Invoice.js';
import { ListTemplate } from './classes/ListTemplate.js';
import { Payment } from './classes/Payment.js';
import { HasFormatter } from './interfaces/HasFormatter.js';

// let docOne: HasFormatter;
// let docTwo: HasFormatter;

// docOne = new Invoice('yoshi', 'web work', 250);
// docTwo = new Payment('mario', 'plumbing', 200);

// let docs: HasFormatter[] = [];
// docs.push(docOne);
// docs.push(docTwo);
// console.log(docs);

const invOne = new Invoice('mario', 'work on the mario website', 250);
const invTwo = new Invoice('luigi', 'work on the luigi website', 300);

let invoices: Invoice[] = [];
invoices.push(invOne);
invoices.push(invTwo);

invoices.forEach(inv => {
  console.log(inv.client, /*inv.details,*/ inv.amount, inv.format());
})



const form = document.querySelector('.new-item-form') as HTMLFormElement;
console.log(form.children);

// inputs
const type = document.querySelector('#type') as HTMLInputElement;
const tofrom = document.querySelector('#tofrom') as HTMLInputElement;
const details = document.querySelector('#details') as HTMLInputElement;
const amount = document.querySelector('#amount') as HTMLInputElement;

//list template instance
const ul = document.querySelector('ul')!;
const list = new ListTemplate(ul);
form.addEventListener('submit', (e: Event) => {
  e.preventDefault();
  let values: [string, string, number];
  values = [tofrom.value, details.value, amount.valueAsNumber];

  let doc: HasFormatter;
  if(type.value === 'invoice'){
      doc = new Invoice(...values)
  
  } else {
    doc = new Payment(...values);
  }

  list.render(doc, type.value, 'end');
  console.log(
    type.value, 
    tofrom.value, 
    details.value, 
    amount.valueAsNumber
  );
  //or console.log(doc.format())
});

/*generics helps create reusable blocks of code that 
can be used with different types rather than a single one.*/
 const addUID = <T extends { name: string }>(obj: T) => {
  let uid = Math.floor(Math.random() * 100);
  return {...obj, uid};
 }

 let docOne = addUID({name: 'yoshi', age: 40})
 // let docTwo = addUID('hello') //error because string is not an object

 console.log(docOne.age);

 //with interfaces
 /*nterface Resource<T>{
  uid: number;
  resourceName: string;
  data: T;
 }

 const docThree: Resource<object> = {
  uid: 1,
  resourceName: 'person',
  data: {name: 'Karen'}
 }

 const docFour: Resource<string[]> = {
  uid: 2,
  resourceName: 'shoppingList',
  data: ['milk', 'bread', 'butter']
 }
console.log(docThree, docFour);*/
//ENUMS
enum ResourceType { BOOK, AUTHOR, FILM, DIRECTOR, PERSON };
interface Resource<T>{
  uid: number;
  resourceType: ResourceType;
  data: T;
}

  const docFive: Resource<object> = {
  uid: 1,
  resourceType: ResourceType.PERSON,
  data: {name: 'Karen'}
}
const docSix: Resource<object> = {
  uid: 10,
  resourceType: ResourceType.BOOK,
  data: {name: 'Yoshi'}
}
console.log(docFive, docSix);
// Tuples
let arr = ['ryu', 25, true];
arr[0] = false;
arr[1] = 'yoshi';
arr = [30, false, 'yoshi'];
let tup: [string, number, boolean] = ['ryu', 25, true];
tup[0] = 'ken';
tup[1] = 30;
let student: [string, number];
student = ['chun-li', 223423];