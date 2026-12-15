//JSON: javaScript Object Notation
//JSON is one of the most important concepts in JavaScript because React applications frequently communicate with backend APIs using JSON.
//JSON is a lightweight data-interchange format used to store and exchange data between applications.

//BACKEND SEND DATA IN THE FROM OF ======JESSON====== FRONTEND DISPLAY THAT DATA USING REACT

// {
//   "name": "Anand",
//   "age": 22,
//   "isDeveloper": true,       //THIS IS THE EXAMPLE OF THE JESSON
//   "salary": null
// }


//THIS JAVA RULES ARE VERY IMPORATNT SAME AS A POSTMAN JESSON NOTHING ELSE....

// 1. Data is written in key-value pairs.                      
// 2. Keys must be enclosed in double quotes.
// 3. String values must use double quotes.
// 4. Numbers do not require quotes.
// 5. Boolean values are true or false.
// 6. null represents an empty or absent value.
// 7. JSON does not support comments.
// 8. The last property must not have a trailing comma.


// MAIN DIFFERANCE BETWEEN THE JS OBJECTS AND JESSON

// JavaScript Object	                   JSON
// Keys can be unquoted	                   Keys require double quotes
// Supports functions	                   Does not support functions
// Supports undefined	                   Does not support undefined
// Supports comments in code   	           Does not support comments
// JavaScript language feature	           Data-interchange format



//JSON.PARSE() THIS METHOD IS USED TO CONVERT THEJSON INTO THE OBJECT

const jsonData = '{"name":"Anand","age":22,"Marks":65}';
const convertObject = JSON.parse(jsonData);
console.log(convertObject);      // IT WILL CONVERT THE JSON DATA INTO OBJECTS 
console.log(typeof convertObject);


//JSON.STRINGIFY() THIS METHOD IS USED FOR THE CONVERT OBJECT INTO THE JESON

const myObject ={

    myname:"Amar",
    mygame:"Cricket",
    myAge:22,
    myKYC:true
}

const convertJson = JSON.stringify(myObject);
console.log(convertJson);     // Converted the Object Literals into the JSON







