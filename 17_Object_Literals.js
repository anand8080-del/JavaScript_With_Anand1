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

