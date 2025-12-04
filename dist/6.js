"use strict";
function rev() {
    var input1 = document.getElementById('value1');
    var value1 = Number(input1.value);
    var num = value1;
    var reverse = 0;
    while (num > 0) {
        var last = num % 10;
        reverse = reverse * 10 + last;
        num = Math.floor(num / 10);
    }
    console.log(reverse);
}
