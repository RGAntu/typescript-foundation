"use strict";
// Function 
// arrow function, nomal function 
Object.defineProperty(exports, "__esModule", { value: true });
function addNormal(num1, num2) {
    return num1 + num2;
}
addNormal(2, 5);
const addArrow = (num1, num2) => num1 + num2;
addArrow(3, 10);
// object => function = Method
const poorUser = {
    balance: 0,
    addBalance(value) {
        const totalBalance = this.balance + value;
        return totalBalance;
    }
};
poorUser.addBalance(5000);
//# sourceMappingURL=function.js.map