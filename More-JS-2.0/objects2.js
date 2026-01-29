//   const tinderUser = new Object()   // Singleton 

const tinderUser = {};                // Not Singleton

tinderUser.id = "123abc"
tinderUser.name = "Rehman"
tinderUser.isLoggedIn = false

console.log(tinderUser);


const regularUser = {
    email: "hello@chatgpt.com",
    fullname:{
        userfullname:{
            firstname:"Abdul",
            lastname:"Rehman"
        }
    }
}

console.log(regularUser.fullname.userfullname.firstname);



const obj1 = {1 : "a" , 2 : "b"};
const obj2 = {3 : "c" , 3 : "d"};

// const obj3 = Object.assign(obj1 , obj2);         // One way to merge 

const obj3 = {...obj1, ...obj2}                     // Second main way spread  
console.log(obj3);


console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));
console.log(tinderUser.hasOwnProperty("name"));





const course = {
    courseName: "JS in Urdu",
    price: "999",
    courseInstructor: "Rehman"
}

const {courseInstructor: instructor} = course;
// console.log(courseInstructor); 
console.log(instructor); 

