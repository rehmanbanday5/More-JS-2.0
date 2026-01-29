function sayMyName() {
  console.log("R");
  console.log("E");
  console.log("H");
  console.log("M");
  console.log("A");
  console.log("N");
}

sayMyName();

// function addTwoNumbers(number1 , number2){
//     console.log(number1 + number2);
// }

function addTwoNumbers(number1, number2) {
  let result = number1 + number2;
  return result;
}
const result = addTwoNumbers(290, 5);
console.log("Result:", result);

function loginUserMessage(username) {
  return `${username} just logged in`;
}

console.log(loginUserMessage("Rehman"));

function calculateCartPrice(...num1) {
  // (...) used as spread and rest operator
  return num1;
}

console.log(calculateCartPrice(200, 300, 400));

const user = {
  username: "Rehman",
  price: 999,
};

function handleObject(anyObject) {
  console.log(
    `Username is ${anyObject.username} and price is ${anyObject.price}`,
  );
}

handleObject(user);




const myNewArray = [295, 5911, 201];

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray));


