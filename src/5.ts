function sum(): void {

    const input1 = document.getElementById('frist') as HTMLInputElement;
    const input2 = document.getElementById('secound') as HTMLInputElement;

    let frist: number = Number(input1.value);
    let secound: number = Number(input2.value);

    let total: number = 0;

    for (let i: number = frist; i <= secound; i++) {
        total += i;
    }

    console.log("Total Sum =", total);
}

