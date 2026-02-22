require("./xyz.js");
// const obj = require("./sum.js");
// const { x, calculateSum } = require("./calculate/sum.js");
// const {calculateMultiply} = require("./calculate/multiply.js")
// import { x, calculateSum } from './sum.js';
const { calculateMultiply, calculateSum } = require("./calculate");

var name = "Raghav";

var a = 10;

var b = 20;
calculateSum(a, b);
calculateMultiply(a, b);
// console.log(x);
