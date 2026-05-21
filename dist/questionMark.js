"use strict";
// ? : ternary operator : decision making
// ?? : nullish coalesing operator : null / undefined
// ?. optional chainging
Object.defineProperty(exports, "__esModule", { value: true });
const EligibleForMarrige = (age) => {
    // if (age >= 21){
    //     console.log("You are Eligible for Marriage");
    // }else{
    //     console.log("you are not Eligible");
    // }
    const result = age >= 21 ? "You are Eligible for Marriage" : "you are not Eligible";
    return result;
};
const EligibleResult = EligibleForMarrige(20);
console.log(EligibleResult);
const userTheme = null;
const selectedTheme = userTheme ?? "Light theme";
console.log(selectedTheme);
const isAuthenticate = null;
const resultWithTernery = isAuthenticate ? isAuthenticate : 'You are a guest';
const resultWithNullish = isAuthenticate ? isAuthenticate : 'You are a guest';
console.log({ resultWithTernery }, { resultWithNullish });
// Optional chainging 
const user = {
    address: {
        city: 'Dhaka',
        town: "Soanargaon",
    },
};
const postalCode = user.address.postalCode;
console.log(postalCode);
//# sourceMappingURL=questionMark.js.map