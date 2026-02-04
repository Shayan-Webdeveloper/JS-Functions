// Exercise 1
// Add Two Numbers
console.log("Exercise 1")
console.log("1) Add Two Numbers")
function add(a, b) {
    let sum = a + b
    return sum;
}

console.log(add(2,3))
console.log(add(5,6))
console.log("")
console.log("***************************************************************")




// Exercise 2
// Multiply Two Numbers
console.log("Exercise 2")
console.log("2) Multiply Two Numbers")
function multiply(a, b) {
    let multiply = a * b
    return multiply;
}

console.log(multiply(2,3))
console.log(multiply(5,6))
console.log("")
console.log("***************************************************************")




// Exercise 3
// Say Hello
console.log("Exercise 3")
console.log("3)Say Hello")
function greet(name) {
    return "Hello "+ name
}

console.log(greet("Ali"))
console.log(greet("Ahmed"))
console.log("")
console.log("***************************************************************")




// Exercise 4
// Check Even Number
console.log("Exercise 4")
console.log("4) Check Even Number")
function iseven(num) {
    if (num%2 === 0) {
        return "even number"
    }
    else {
        return "odd number"

    }
}

console.log(iseven(200))
console.log(iseven(63))
console.log("***************************************************************")




// Exercise 5
// Count Array Items
console.log("Exercise 5")
console.log("5) Count Array Items")
function countitems(arr) {
    return arr.length    
}

console.log(countitems([1, 2, 3]))
console.log(countitems(["a","b"]))
console.log("***************************************************************")




// Exercise 6
// Find Bigger Number
console.log("Exercise 6")
console.log("6) Find Bigger Number")
function bigger(a, b) {
    if (a > b) {
        return a;
    }
    else {
        return b;
    }
}

console.log(bigger(5, 10))
console.log(bigger(20, 3))
console.log("***************************************************************")