"use strict";
function add2() {
    var input1 = document.getElementById('value1');
    var input2 = document.getElementById('value2');
    var value1 = Number(input1.value);
    var value2 = Number(input2.value);
    var i = value1;
    while (i <= value2) {
        if (i % 2 !== 0) {
            console.log(i); // odd number print
        }
        i++;
    }
}
