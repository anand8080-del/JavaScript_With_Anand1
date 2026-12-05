/**#)Important Number Methods in an JavaScript
   1).isInteger
   2).isNaN
   3)isFinite
   4).parseInt
   5)parseFloat
   6).MAX_VALUE and .MIN_VALUE
   
   this is the important methods for the Number in javaScript 
*/

let number = 10/0;
console.log(Number.isInteger(number)); //if Number is Integer then its return true otherwise false

//////////////////////////////////////////////////////////////////////////////////////////////////////////////

console.log(Number.isNaN(number));  // it will return false becouse its not a Null Operation 


console.log(Number.isFinite(number)); // it is used to check the Number is Finite or Infinite 

let nummm = "456789rtyui";
console.log(Number.parseInt(nummm));  // it will give the only Number remaining things removed

console.log(Number.parseFloat(nummm)); // same as it convert into Proper Float

//MAX_VALUE is the same as a java used to take +infinity

//MIN_VALUE is the used for the take value -infinity