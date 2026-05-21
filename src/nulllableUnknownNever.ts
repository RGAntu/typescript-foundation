const getUser = (input: string | null) => {
    if(input){
        console.log(`User From Db ${input}`)
    }
    else{
        console.log("All User from DB");
    }
}

getUser(null);


// unknown 

const discountCalculator = (input: unknown) => {
    if(typeof input === "number"){
        const discountPrice = input * 0.1;
        console.log(discountPrice);
    }
    else if (typeof input === "string"){
        const [first] = input.split(" ");
        console.log(Number(first) * 0.1);
    }

    else{
        console.log("Wrong Input")
    }
}


discountCalculator(100);
discountCalculator("100 Tk");
discountCalculator(null)



// void


const throwError = (msg : string): never => {
    throw new Error(msg)
}

throwError('Error...')