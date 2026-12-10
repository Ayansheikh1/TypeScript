function identity<T>(value:T):T{
    return value;
}

let user1 = identity<string>("Ayan")

console.log(user1);
