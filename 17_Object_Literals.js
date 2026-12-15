//Object Literals in javaScript
//An Object Literal in JavaScript is a way to create an object directly using curly braces {}.
//  It stores data in the form of key-value pairs, where keys are called properties and values can be strings, numbers, booleans, arrays, functions, or even other objects.

const userDetails = {

    name:"anand",
    age:22,
    fav_game:"cricket",
    gen:"male",
    email:"anand23r@gmail.com"

};

// there are two ways to call the objects 
console.log(userDetails.name);
console.log(userDetails["name"]);  // there us the two ways to call the Object in JavaScript

const info = {

    name:"anand",
    "game":"Cricket",
    "age":22,
    gen:"male"
}

console.log(info.age);

const info2 = {
    name:"Ananad",
    game:"Cricket",
    ["age"]:22,
    Domain:"java developer"
}

console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
console.log(info2.age);
console.log(info2["age"]);

// this 3 is the imporant ways to the Define Objects in an JavaScript

//Now Operations on the Object 

info2.game="HolleyBall";

console.log(info2.game);  // it will change the Actual Object value 

 //.freeze method in an Object

// if you want does not change the value of objects then use this method .freeze

Object.freeze(info2);  // if use this method then then Object Not Changing 

//info2.name="Ananda";
// console.log(name);  //if you try to change the name then it will throw the:: Exception ReferenceError: name is not defined


