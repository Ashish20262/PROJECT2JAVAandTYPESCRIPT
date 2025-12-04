"use strict";
function d(event) {
    event.preventDefault(); // page reload rokva mate
    var input1 = document.getElementById("value1");
    var input2 = document.getElementById("value2");
    var value1 = Number(input1.value);
    var value2 = Number(input2.value);
    for (var i = value1; i <= value2; i++) {
        console.log(i);
    }
}
// function global scope ma attach karvi pade HTML button mate
window.add = add;
