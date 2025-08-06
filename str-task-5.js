//Capitalize Every first Letter of each word in a String
let str = "hello munna how are you";

// Step 1: Split string into words
let words = str.split(" ");

// Step 2: Capitalize each word
for (let i = 0; i < words.length; i++) {
  let word = words[i];
  words[i] = word[0].toUpperCase() + word.slice(1);
}

// Step 3: Join the words back together
let result = words.join(" ");
console.log(result);