// Function 
// arrow function, nomal function 


function addNormal(num1: number, num2: number): number{
    return num1 + num2;
}

addNormal(2, 5);


const addArrow = (num1: number, num2: number): number => num1 + num2;

addArrow(3, 10);


// object => function = Method

const poorUser = {
    balance: 0,
    addBalance(value: number): number {
        const totalBalance = this.balance + value;
        return totalBalance;
    }
}

poorUser.addBalance(5000);