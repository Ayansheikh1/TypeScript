
//Create a function identity that accepts any type and returns the same value with the same type.
function identity<T>(value:T):T{
    return value;
}

let user1 = identity<string>("Ayan")
let user2 = identity("sheikh") //T inferred as a string

console.log(user1);



//Create a function getLastElement that accepts an array and returns its last element.
function getLastElement<T>(items:T[]):T | undefined{
    return items[items.length-1];
}

let lastElement = getLastElement<number>([10,20,30]);

console.log(lastElement);


//Create a function createPair that accepts two different types and returns them as a tuple.

function createPair<T,U>(first:T,second:U):[T,U]{
    return [first,second];
}

const tuple = createPair<number,string>(24,"Ayan");

console.log(tuple);


//Create an interface ApiResponse<T> containing:
// - success: boolean
// - message: string
// - data: T

interface ApiResponse<T>{
    success:boolean;
    message:string;
    data:T
}


// Create a function getLength that accepts strings and arrays, returning their length. Use generic constraints.

function getLength<T extends {length:number} >(value:T) : number{
    return value.length;
}




//Create a generic PaginatedResponse<T> containing:
// - data: array of T
// - total: number
// - page: number
// - limit: number
// Test it with a User interface.


interface User {
    id:number;
    name: string;
}

interface PaginatedResponse<T>{
    data:T[];
    total:number;
    page:number;
    limit: number;
};

const response:PaginatedResponse<User> = {
    data:[{
        id:1,
        name:"Ayan"
    }],
    total:50,
    page:10,
    limit:50
}
