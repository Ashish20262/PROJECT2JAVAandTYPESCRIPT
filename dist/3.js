"use strict";
function add1() {
    var input1 = document.getElementById('value1');
    var input2 = document.getElementById('value2');
    var value1 = Number(input1.value);
    var value2 = Number(input2.value);
    for (var i = value1; i <= value2; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}
