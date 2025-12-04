function rev1(): void {

    const input1 = document.getElementById('value1') as HTMLInputElement;

    let value1: number = Number(input1.value);

    let num: number = value1;
    let count: number = 0;

    while (num > 0) {
        count++;
        num = Math.floor(num / 10);
    }

    console.log(count);  
}


