"use strict";
//function basics
// let greet: Function
// greet = () => {
//   console.log('hello, world');
// }
Object.defineProperty(exports, "__esModule", { value: true });
// greet = 'hello';
// greet = () => {
//   console.log('hello, again');
// }
/*? let you chioce either string or number*/
const add = (a, b, c /* ? */ = 10) => {
    console.log(a + b);
    console.log(c);
};
add(5, 10, 'ninja');
const minus = (a, b) => {
    return a + b;
};
let result = minus(10, 7);
console.log(result);
//# sourceMappingURL=lesson8.js.map