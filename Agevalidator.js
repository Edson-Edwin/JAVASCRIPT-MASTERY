// Build a simple age classifier using console.log + alerts/prompts: 
// Ask the user's age, then tell them if they're a child (<13), teenager (13–17), 
// adult (18–64), or senior (65+). Handle edge cases (negative numbers, non-numbers).
const prompt = require('prompt-sync')();
let age=prompt("Please enter your age:");
if (Number.isNaN(age)|| age<0){
    console.log(`You have entered ${age}Please enter a valid age.`);
}
else if (age<13){
    console.log(`You are ${age} so you are a child.`);
}
else if (age<18){
    console.log(`You are ${age} so you are a teenager.`);
}
else if (age<65){
    console.log(`You are ${age} so you are an adult.`);
}
else{
    console.log(`You are ${age} so you are a senior.`);
}