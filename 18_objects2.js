// there are two ways to declare the objects 
//1) with the help of curley braces : this Object is known as a Non Singleton Object 
//2) with the help of Constructor : this Object is Known as Singleton Object 

const constrObject =  new Object();    // this is also return the Empty curley braces
console.log(constrObject);

const myObject = {};                 // this is also return the Empty Curley Braces 

// the main differance is that only singleton and the nonSingleton

// we have also declare the key and value in outside the curley bracess 

myObject.name="Anand";
myObject.game="Cricket";    // we also assign the values Dynamically to the objects 
myObject.id=1;

console.log(myObject);

    // Nested Ojects in an Js 

    const myObj = {

        game:"HolleyBall",

        PersonalInfo: {            // this is Known as a Nested Object in js
            first_name:"Anand",
            last_name:"Jagtap",    
            age:22,
            salary:34567
        },
        accountPassword:"dfghj345678"

    };

    console.log(myObj.PersonalInfo);
   // console.log(myObj.PersonalInfo.name);

    console.log("---------------------------------------------------------------------------------------------------------------");
       
    // How to Combine two Objects In js 

    const obj1 = {1:"anand", 2:"samadhan", 3:"rahul"}
    const obj2 = {4:"shreyaa", 5:"Rahul", 6:"Tushar"}

    // const Obj3 = {obj1, obj2};
    // console.log(Obj3);   // it will Not give me Proper Output so becouse of this we use .assign method
    
    //.assign Method

   const obj4 = {...obj1,...obj2};   //spread Operator 
   console.log(obj4)

   const obj5 = Object.assign({},obj1,obj2);  //assign method is also doing same function
   console.log(obj5);

   // there are two ways to combine the Objects first is 1) Spread Operator and 2).assign method