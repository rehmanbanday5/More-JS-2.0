let a = 300;

if (true){
    let a = 10;
    const b =  20
    console.log("Inner:", a)
}

console.log(a);
// console.log(b);
// console.log(c);




// Nested function/scope 


function one (){
    const username = "Rehman"

    function two (){
        const website ="VS Code"
        console.log(username);
    }

    two()
}

one()




if (true) {
    const username = "Rehman's"
    if (username === "Rehman's") {
        const website = " VS Code"
        console.log(username + website);
    }

    // console.log(website);        // not execute outside of scope
}

    // console.log(username);      //  not execute outside of scope 
    



// ========================= Special ===============================================



console.log(addOne(5));                      // Before Declaration, will execute (hoisting)
function addOne (num){                       // Basic Function
    return num + 1
}


console.log(addTwo(5));                  // Before Declaration, but will not execute 
const addTwo = function (num){           // Basic Function, but also known as expression it is like
     return num + 2;                    // variable that are very strong and can hold JSON values function
}


