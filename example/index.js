"use strict";

const smartForeground = require("../lib");

console.log(smartForeground("black"));
// => #ffffff

console.log(smartForeground("white"));
// => #000000

console.log(smartForeground("yellow"));
// => #000000

console.log(smartForeground("brown"));
// => #ffffff

console.log(smartForeground("#F82125"));
// => #ffffff

console.log(smartForeground("#FFC966"));
// => #000000

console.log(smartForeground("darkred", ["yellow", "#FF0057", "darkred"]));
// => yellow

console.log(smartForeground("yellow", ["yellow", "#FF0057", "darkred"]));
// => darkred

console.log(smartForeground("rgb(255, 25, 255)", ["yellow", "#FF0057", "darkred"]));
// => #FF0057
