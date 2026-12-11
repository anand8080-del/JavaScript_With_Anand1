const accountId = 144553;  // connst having function level scope 
let accountEmail= "anand.rnt.ai"  // let also the function level Scope    they bot are same as a local veriable
var accountPassword="12345"    // var is the same as the instance veriable 
accountCity= "jaypur"
let accountState;

//accountId=3234;
console.log(accountId);
console.table([accountId,accountEmail,accountPassword,accountCity,accountState]);  // console.table will return the table in the form of key and value
console.log(accountState);