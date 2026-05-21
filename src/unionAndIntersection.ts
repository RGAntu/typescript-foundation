// union  |


type UserRole = 'admin' | 'user' | 'guest';

const getDashboard = ( role: UserRole) => {
    if(role === 'admin'){
        return " Admin DashBoard";
    }
    else if ( role = 'user'){
        return "User Dashboard";
    }
    else{
        return "Guest Dashboard";
    }
}



// intersection  & 

type Employee = {
    id: string;
    name: string;
    phoneNo: string;
};

type Manager = {
    designation: string;
    teamSize: number;
};

type EmployeeManager = Employee & Manager

const MrX: EmployeeManager = {
    id: '123',
    name: "MrX",
    phoneNo: '01746446813',
    designation: 'manager',
    teamSize:2,
}