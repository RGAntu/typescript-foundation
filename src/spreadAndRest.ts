const schoolFriend = ['Sujon', "Tonim", "Ashik", "Rajon"];

const friends = ["Alex", "Rockey", "Fahim"];

friends.push(...schoolFriend);
// console.log(friends);



const user = {name: "antu", phone: "01744744483" };
const ohterInfo = {hobby: "Learning a language", favouriteColor: "Black"};

const userInfo = {...user, ...ohterInfo};
// console.log(userInfo);


// rest operator 
const sendInvite = (...friends: string[]) => {
    friends.forEach((friend: string) => {
        console.log(`Sent Invitation to ${friend}`)
    })
}

sendInvite("Sujon", "Tonim", "Ashik");