function add1(): void {

    const input1 = document.getElementById('value1') as HTMLInputElement;
    const input2 = document.getElementById('value2') as HTMLInputElement;

    let value1: number = Number(input1.value);
    let value2: number = Number(input2.value);

    for (let i: number = value1; i <= value2; i++) {
        if (i % 2 === 0) {
            console.log(i);  
        }
    }
}

