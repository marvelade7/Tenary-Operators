// Categories of operators
// Uniary Operator: deals with at last one oprand e.g typeof(), incremaent ++, decrement --
// let num =9
// num--
// console.log(num);


// Binary Operators: deals with at least two operands e.g +, -, *, /

// let num = 2/2
// console.log(num);

// Tenary Operator: deals with at least three operands

// condition ? valueIfTrue : valueIfFalse

// let age = 5
// let canVote = age >= 18 ? 'Can Vote' : 'Cannot Vote'

// display.innerHTML = `${canVote}
// console.log(canVote)



for (i = 1; i <= 50; i++) {
    let numType = i % 2 == 0 ? `<p style='color:blue;'>${i} is even</p>` : `<p style='color:red;'>${i} is odd</p>`
    console.log(numType);
    display.innerHTML += numType;  
}
