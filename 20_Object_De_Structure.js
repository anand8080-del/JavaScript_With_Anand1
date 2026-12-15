//course Instructor 

const course = {

    courseName: "Devops Enginner",
    coursefee:3456789,
    Instructor:"Shradha mam"
}

// if you want to call the Teacher name for the anyWhere 

course.teacherForThis  // for thr teacher we need to remember this Object and call the teacher if this process required again and again
// becouse of this we use the destructor 

const {Instructor: teacherForThis} = course

console.log(course.teacherForThis);  //both are giving the same values 
console.log(teacherForThis);   // this is also giving the same value 
console.log(teacherForThis);// this teacherForThis is de-structure to the mam
// if you call the mam anywhere it will give the same value for youu 
// this is knwon as de-structure
// we can use this mam any where directly this is the main function of the De_Structure

const {courseName: name11} = course

console.log(name11)




