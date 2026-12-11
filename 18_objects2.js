// there are two ways to declare the objects 
//1) with the help of curley braces : this Object is known as a Non Singleton Object 
//2) with the help of Constructor : this Object is Known as Singleton Object 

const constrObject =  new Object();    // this is also return the Empty curley braces
console.log(constrObject);

const myObject = {};                 // this is also return the Empty Curley Braces 

// the main differance is that only singleton and the nonSingleton

// we have also declare the key and value in outside the curley bracess 

myObject.name="Anand";
myObject.game="Cricket";
myObject.id=1;

console.log(myObject);

