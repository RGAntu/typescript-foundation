"use strict";
// union  |
Object.defineProperty(exports, "__esModule", { value: true });
const getDashboard = (role) => {
    if (role === 'admin') {
        return " Admin DashBoard";
    }
    else if (role = 'user') {
        return "User Dashboard";
    }
    else {
        return "Guest Dashboard";
    }
};
const MrX = {
    id: '123',
    name: "MrX",
    phoneNo: '01746446813',
    designation: 'manager',
    teamSize: 2,
};
//# sourceMappingURL=unionAndIntersection.js.map