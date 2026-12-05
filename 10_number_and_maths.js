//in case String Value Divide By the Number then it will Return a NaN Error 

// in case of java it will Give Compilation Error and say te neet kr 

let name = "anand";

let num=45678;

let result=name/num;   // this Not Possible a String Divide By the Number Becouse of this It will return The Error NaN

console.log(result);   // it will return a NaN 

console.log(typeof result)  // the return Type of the NaN is the Number this Type of operations Perform Ten They Return this Error 

console.log(NaN==NaN)    // it will Return Fallse 

// NaN is the Special Numeric Value that represent a Invalid Mathematical Operations 

//################################################################################################################################

//How To Fix Decimal Calculations 
let result2 = 45.4567+5678.4567;

console.log(result2.toFixed(2));  // it will take the 2 fixed points After the .
