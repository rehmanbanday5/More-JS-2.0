// Ek function banao jo 2 numbers ka sum return kare.


function sumTwoValues(){
    let a = 10
    let b = 20
    let sum = a+b
    return sum
    
}

console.log(sumTwoValues());


// Ek function banao jo check kare number even hai ya odd.

function checkEvenOdd(num){
    if(num%2 == 0){
        return "Even number"
    }else{
        return "Odd Number"
    }
}

console.log(checkEvenOdd(5));


// Ek function banao jo string ko uppercase mai convert kare.


function toUpperCaseString(string){
    return string.toUpperCase()
}

console.log(toUpperCaseString("Hello World"));


// Ek array banao "banana" ko "orange" se replace karo.

let fruits = ["Apple" , "Banana" , "Mango"]

fruits[1] = "Orange"
console.log(fruits);



//  Array mai se largest number find karo

let colors = ["red", "blue", "green"];

if (colors.includes("blue")) {
  console.log("Blue exists in the array");
} else {
  console.log("Blue does not exist in the array");
}




// Ek object banao car  year ko update karo 2024 mai.

let car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022,
};

car.year = 2024; 

console.log(car);


// Ek object banao user  Check karo "email" property exist karti hai ya nahi.

let user = {
    name : "Abdul Rehman",
    email : "rehmanbanday@chatgpt.com",
    registration : 1234
}

if("email" in user){
    console.log("Email property exists");
}else{
    console.log("Email proeprty does not exist");
    
}

// Ek object banao person: Ek new property add karo: country = "Pakistan"

let person = {
    name : "Abdul Rehman",
    city : "RWP",
}

person.country = "Pakistan";
console.log(person);


