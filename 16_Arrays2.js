// concate and Spread methods in Array 
const arr =["Anand","Samadhan","Tejas"]

const arr2 = ["tushar ","rahul","Shreysh"]

const newarr = arr.concat(arr2);   // adding two Strings 
//console.log(newarr);


const newaaree = [...arr2,...arr,...newarr];  // this tripple dots is Knwon as a Splice Operator in js 
                                              // this also doing Concation of the multiple Arrays 

console.log(newaaree);       

//.flat is used for the Split Out the Array Inside the Array

const newaare = [231,423,23,321,[32,65,76,7,6,[65,65,4,43,54],53,35,435]];

const vjk = newaare.flat(Infinity)  
console.log(vjk);


let num=10;
let num1 =12;``
let num3=13;
console.log(Array.of(num,num1,num3));  // this .of method is used to Create a new Array just you have to pass the Veriables 

