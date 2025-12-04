"use strict";
function sum() {
    var input1 = document.getElementById('frist');
    var input2 = document.getElementById('secound');
    var frist = Number(input1.value);
    var secound = Number(input2.value);
    var total = 0;
    for (var i = frist; i <= secound; i++) {
        total += i;
    }
    console.log("Total Sum =", total);
}
