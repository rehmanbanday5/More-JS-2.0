const array = [1, 2, 3, 4, 5];
console.log(array[1]);

const array2 = new Array(1, 2, 3, 4, 5);

// Array Methods :

array.push(6);
array.pop();
array.unshift(0);
array.shift();

console.log(array.includes(5));
console.log(array.indexOf(3));

const newarr = array.join();
console.log(newarr);

let teamOne = ["Rehman", "Abdul", "Banday"];
let teamTwo = ["Noor", "Hadi", "Hassan"];

// const allTeams = teamOne.concat(teamTwo);
// console.log(allTeams);

const allTeams = [...teamOne,...teamTwo];
console.log(allTeams);

const anotherArray = [0,1,2,3,[4,5], [[6 , 7,8],9]]

const realArray = anotherArray.flat(Infinity);
console.log(realArray);
