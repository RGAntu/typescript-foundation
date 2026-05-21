// array , object

// ts - tuple

let bazarList: string[] = ['eggs', 'milk', 'bananak'];
// bazarList.push(true);

let mixArr : (string | number)[] = ["milk", 2, 'powder' ];
// mixArr.push(true);


// let coordinates: [number, number] = [20, 23, 34];

let couple: [string, string] = ["Husband", "Wife"]

let destination: [string, string, number] = ["Dhaka", "HCI", 19];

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



const user: {
    readonly organization: string; // access modifier
    firstName: string;
    middleName?: string; // optional type
    lastName: string;
    isMarried: boolean;
} = {
    organization: "Programming Hero",
    firstName: "Uttam",
    lastName: "Ghosh",
    isMarried: true,
}


// user.organization = "Next Level Development";
console.log(user)



const arr: number[] = [2, 4, 6];
const sqrArr = arr.map((elem: number) =>  elem * elem);