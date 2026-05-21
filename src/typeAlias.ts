
type user = {
    id: number,
    name:{
        firstName: string,
        lastName: string,
    },
    gender:'male' | 'female',
    contactNo: string,
    address: {
        division: string,
        city: string,
    }

} 


const user1: user = {
    id: 123,
    name:{
        firstName: "Redoy",
        lastName: "Antu"
    },
    gender: "male",
    contactNo: '01633581574',
    address: {
        division: "dhaka",
        city:"Sonargaon"
        
    }
}

const user2: user = {
    id: 124,
    name:{
        firstName: "Joe",
        lastName: "Handry"
    },
    gender: "female",
    contactNo: '01633581573',
    address: {
        division: "dhaka",
        city:"Sonargaon"
        
    }
}


type IsAdmin = true;

const isAdmin:  IsAdmin = true;



type Name = string

const myName: Name = "antu";
console.log(myName)



// function 

type AddFunction = (num1: number, num2: number) => number;

const add: AddFunction = ( num1, num2) => num1 + num2;