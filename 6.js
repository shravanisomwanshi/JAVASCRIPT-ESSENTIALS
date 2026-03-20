// //Practice Q1-----------
// function div(a,b) {
//     if (b == 0) {
//         throw new rangeError ("can't divide by 0");
//     }
//     return a / b;
// }
// console.log(div(4,2)); // -> 2
// console.log(div(4,0)); // -> Uncaught RangeError: can't divide by 0

// //Practice Q2----------
// for (let i = 0; i < numbers.length; i++) {
//     let result;
//     try {
//         result = div(1000, numbers[i]);
//     } catch (e) {
//         result = e.message;
//     }
//     console.log(result);
// }