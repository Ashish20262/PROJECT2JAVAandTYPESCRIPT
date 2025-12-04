function rev(): void {

    const input1 = document.getElementById('value1') as HTMLInputElement;

    let value1: number = Number(input1.value);

    let num: number = value1;
    let reverse: number = 0;

    while (num > 0) {
        let last: number = num % 10;
        reverse = reverse * 10 + last;
        num = Math.floor(num / 10);
    }

    console.log(reverse);
}


