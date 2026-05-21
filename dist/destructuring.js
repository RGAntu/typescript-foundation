"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user = {
    name: {
        firstName: "Redoy",
        middleName: "Ghosh",
        lastName: "Antu",
    },
    gender: "Male",
    favouriteColor: "Black"
};
const { favouriteColor } = user;
console.log(favouriteColor);
const { name: { middleName: myMiddleName } } = user;
console.log(myMiddleName);
const friends = ["Antu", "Tonim", "Ashik", "Sujon"];
console.log(friends[1]);
const [, , childhoodFriend] = friends;
console.table(childhoodFriend);
//# sourceMappingURL=destructuring.js.map