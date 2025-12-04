"use strict";
function add3() {
    var input1 = document.getElementById('value1');
    var input2 = document.getElementById('value2');
    var value1 = Number(input1.value);
    var value2 = Number(input2.value);
    for (var i = value1; i <= value2; i++) {
        for (var j = value1; j <= value2; j++) {
            document.write("*");
        }
        document.write("<br>");
    }
}
