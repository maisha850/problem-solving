// Problem-01 Reverse a String
const reverseString=(str)=>{
return str.split("").reverse().join("")
}
console.log(reverseString("hello"))

// Problem-02 Count Vowels in a String
const countVowel=(str)=>{
let vowel = "aeiouAEIOU"
let count = 0;
for(let char of str){
if(vowel.includes(char)){
    count++
}
}
return count
}
console.log(countVowel("programming"))

// Problem 3: Check for Palindrome
const isPlaindrome=(str)=>{
const reversed = str.split("").reverse().join("")
return reversed === str
}
console.log(isPlaindrome("madam"))

// Problem 4: Find the Maximum Number
const maxNum=(arr)=>{
return Math.max(...arr)
}
console.log(maxNum([5, 1, 9, 3]))

// Problem 5: Remove Duplicates from an Array
const removeDuplicates=(arr)=>{
return [...new Set(arr)]
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4]))

// Problem 6: Sum of All Numbers in an Array
const sumNumbers=(number)=>{
let count = 0
for(let num of number ){
count=count+num
}
return count
}
console.log(sumNumbers([1, 2, 3, 4]))

// Problem 7: Find Even Numbers in an Array
const findEvenNum=(number)=>{
let evenNum = []
for(let num of number){
    if(num % 2 === 0){
    evenNum.push(num)

}
}
    return evenNum

}
console.log(findEvenNum([1, 2, 3, 4, 5, 6]))

// Problem 8: Capitalize First Letter of Each Word
const capitalizeWord=(str)=>{
const newWord = str.split(" ").map(word=>word.charAt(0).toUpperCase() + word.slice(1)).join(" ")
return newWord
}
console.log(capitalizeWord("hello world"))

// Problem 9: Find the Factorial of a Number
const factorialNum=(n)=>{
    let result = 1
    for(let i = 1; i<=n; i++){
        result *= i
    }
    return result
}
console.log(factorialNum(5))

// Problem 10: PingPong Challenge
const pingPong=()=>{
      for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) console.log("PingPong");
    else if (i % 3 === 0) console.log("Ping");
    else if (i % 5 === 0) console.log("Pong");
    else console.log(i);
  }
}
pingPong()