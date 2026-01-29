//  object literals 
//  Singleton


const mySym = Symbol("key1");    // declare symbol


const JsUser = {
    name:"Abdul Rehman",
    [mySym] : "MyKey1",
    age: 20,
    location: "RWP",
    email: "rehmanbanday5@gmail.com",
    isLoggedIn: false,
    lastloginDays: ["Monday", "Tuesday"],
    "Another Location" : "ISB"
}

// console.log(JsUser.email)
// console.log(JsUser["email"]);   //Right 
// console.log(JsUser["Another Location"]);    
// console.log(JsUser[mySym]);    

JsUser.email = "rehman5@gmail.com" ; // change 


// Object.freeze(JsUser)                        // Cannot Change freeze 

JsUser.email = "rehman56@gmail.com" ; 
// console.log(JsUser);


// With Function 

JsUser.greeting = function(){
    console.log("Hello JS User");
}

JsUser.greetingTwo = function () {
  console.log(`Hello JS User, ${this.name}`);
};

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());


