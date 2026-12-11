// How to Combine two Objects In js 

    const obj1 = {1:"anand", 2:"samadhan", 3:"rahul"}
    const obj2 = {4:"shreyaa", 5:"Rahul", 6:"Tushar"}

    // const Obj3 = {obj1, obj2};
    // console.log(Obj3);   // it will Not give me Proper Output so becouse of this we use .assign method
    
    //.assign Method

   const obj4 = {...obj1,...obj2};
   console.log(obj4)

   const obj5 = Object.assign({},obj1,obj2);
   console.log(obj5);

   // inside the array we can also the write Multiple Objects 
   const conArr = [{name:"Ananad", game:"Cricket",id:1},{name:"ganesh",game:"Hollyball",id:2},{name:"samadhan",game:"paly",id:3}];
   let namer =conArr[0].name;
   console.log(namer);  

   // if you want only keys then 
   console.log(Object.keys(conArr));

   //if you want only values then 
   console.log(Object.values(conArr));

