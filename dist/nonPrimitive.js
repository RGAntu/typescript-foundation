"use strict";
// array , object
Object.defineProperty(exports, "__esModule", { value: true });
// ts - tuple
let bazarList = ['eggs', 'milk', 'bananak'];
// bazarList.push(true);
let mixArr = ["milk", 2, 'powder'];
// mixArr.push(true);
// let coordinates: [number, number] = [20, 23, 34];
let couple = ["Husband", "Wife"];
let destination = ["Dhaka", "HCI", 19];
// refernce type : object 
// const user: {
//     organization: "Programming Hero", // value => type : Literal type
//     firstName: string;
//     middleName?: string; // optional type
//     lastName: string;
//     isMarried: boolean;
// } = {
//     organization: "Programming Hero",
//     firstName: "Uttam",
//     lastName: "Ghosh",
//     isMarried: true,
// }
// user.organization = "Next Level Development";
// console.log(user)
const user = {
    organization: "Programming Hero",
    firstName: "Uttam",
    lastName: "Ghosh",
    isMarried: true,
};
// user.organization = "Next Level Development";
console.log(user);
const arr = [2, 4, 6];
const sqrArr = arr.map((elem) => elem * elem);
//# sourceMappingURL=nonPrimitive.js.map