"use strict";
function rev1() {
    var input1 = document.getElementById('value1');
    var value1 = Number(input1.value);
    var num = value1;
    var count = 0;
    while (num > 0) {
        count++;
        num = Math.floor(num / 10);
    }
    console.log(count);
}
