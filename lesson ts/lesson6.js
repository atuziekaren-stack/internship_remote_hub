"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//Dynamic types :any ; this let's the variable class have any class
let age = 25;
age = true;
console.log(age);
age = 'hello';
console.log(age);
age = { name: 'luigi' };
console.log(age);
let mixed = [];
mixed.push(5);
mixed.push('mario');
mixed.push(false);
console.log(mixed);
let ninja;
ninja = { name: 'yoshi', age: 25 };
console.log(ninja);
ninja = { name: 25, age: 'yoshi' };
console.log(ninja);
//# sourceMappingURL=lesson6.js.map