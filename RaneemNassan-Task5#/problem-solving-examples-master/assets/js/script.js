// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

let text = prompt("enter the text")
let revers = ""
for (let i = text.length-1; i >= 0; i--) {
    revers += text[i]   
}
console.log(revers);

// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function isPalindrome(){
    let text = prompt("enter the text")
    let revers = ""
    for (let i = text.length-1; i >= 0; i--) {
        revers += text[i]
    }
    if(text === revers){
        return true; 
    }
    else { 
        return false ;
    }
}
console.log( isPalindrome());


// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function maxNumber(array){
    let max= Number(array[0] )
    for (let i = 0; i< array.length; i++) {
        if( Number(array[i]) > max){
            max=Number(array[i])
        }  
    }
    return max
}
console.log(maxNumber([1, 5, 3, 9, 2]));

// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
function factorial(){
     let number = prompt("enter the number :")
     let result = 1
     for (let i = number; i >= 1 ;i--) {
        result *= i 
     }
     return result
}
console.log(factorial());

// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function  primeNumber(){
    let number= Number(prompt("enter number:"))
    let array = []
    if(number <= 1){
        return false
    }
    for(let i=2; i < number; i++)
        if(number%i == 0){ 
           array[array.length] = i
        }
    if(array.length ==0){
       return true
        
    }
    else{
        let message =  "false (because it's divisible by " 
        for (let i = 0; i < array.length; i++) {
            message += (i == array.length - 1 ? "and": (i==0 ? "":","))+array[i]
            
        }
         return message + ")"
    }
}
console.log(primeNumber());



// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(){
    let numbers = prompt("enter arry").split(",")
    let newArray = []
    for( let i = 0;i < numbers.length; i++){
       let found = false

       for (let j = 0; j < newArray.length; j++) {
            if(numbers[i] == newArray[j]){
                found = true
            }
        }
        if(found == true){
            continue
        }
        newArray[newArray.length] = numbers[i]
    }
    return newArray
}
console.log(removeDuplicates());


// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function findMissingNumber() {
    let numbers = prompt("enter the numbers").split(",")
    let sum = 0
    for(let i = 0;i < numbers.length; i++){
        sum += Number( numbers[i])
    }
    let n = numbers.length + 1
    let total =(n *(n+1))/2
    return total - sum
    
}
console.log(findMissingNumber());



// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

function capitalizeLetter () {
    let word = prompt("enter a sentence:").split(" ")
    let result = ""
    for(let i = 0;i < word.length; i++){
        result += word[i].charAt(0).toUpperCase()+word[i].slice(1)+" " 
    }
    return result
}
console.log(capitalizeLetter ());


// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false


function anagramCheck(world1,world2) {
    if(world1.length != world2.length){
        return false
    }
    for(let i = 0 ;i< world1.length; i++){
        let count1 = 0
        let count2 = 0
        for(let j = 0 ;j < world1.length; j++){
            if(world1[i] == world1[j]){
                count1++
            }
            if(world1[i] == world2[j]){
                count2++
            }
        }
        if(count1 != count2){
            return false
        }
    }
    return true 
}
console.log(anagramCheck("hello", "world"));
console.log(anagramCheck("listen", "silent"));


// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
function chunkArray(array,size){
    let result = []
    let chunk = []
    for (let i = 0;  i< array.length; i++) {
        chunk[chunk.length] = array[i]

        if(chunk.length == size){
            result[result.length] = chunk
            chunk = []
        } 
    }
    if(chunk.length > 0){
        result[result.length] = chunk
    }
    return result
}
console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3));




// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function findPair(array,target) {
    for(let i = 0;i < array.length ; i++){
        for(let j = i+1;j < array.length ; j++){
            if(array[i]+array[j] == target){
                return[array[i],array[j]]
            }

        }
    }
    return[] 
}
console.log(findPair([10, 5, 2, 7, 8, 3], 10));


// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
function rotateLeft(array,n){
    let result = []
    let index = 0
    for (let  i= n;  i< array.length; i++) {
        result[index]=array[i]
        index++  
    }
    for (let  i= 0;  i< n; i++) {
        result[index]=array[i]
        index++ 
    }
    return result
}
console.log(rotateLeft([1, 2, 3, 4, 5], 2));


// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
function intersectionArrays (array1,array2) {
    let result = []
    for (let i = 0; i < array1.length; i++) {
        for (let j = 0; j < array2.length; j++) {
            if(array1[i] == array2[j]){
                result[result.length]=array1[i]
            }
        }
        
    }
    return result
}
console.log(intersectionArrays ([1, 2, 3, 4], [3, 4, 5, 6]));


// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

function countCharacterFrequency (str) {
    let result = {}
    for (let i = 0; i < str.length; i++) {
        let char = str[i]
        if(result[char]){
            result[char]++
        }
        else{
            result[char]=1
        }
        
    }
    return result   
}
console.log(countCharacterFrequency ("hello"));


// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]
function flattenArray(array) {
    let result = []
    for (let i = 0; i < array.length; i++) {
        if(Array.isArray(array[i])){
            let inside = flattenArray(array[i])
            for (let j = 0; j < inside.length; j++) {
                result[result.length] = inside[j]
            }
        }
        else{
            result[result.length] = array[i]
        }
    }
    return result
}
console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));


// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function longestWord(text) {
    let word = ""
    let longest = ""
    for (let i = 0; i <= text.length; i++) {
        if(text[i] != " " && i <text.length ){
            word += text[i]
        }
        else{
            if(word.length > longest.length){
             longest = word
            }
            word=""
        } 
    }
    return longest
}
console.log(longestWord("The quick brown fox jumped over the lazy dog"));


// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequentElemen(array) {
    let most = array[0]
    let countMax = 0

    for (let i = 0; i < array.length; i++) {
        let count = 0
        for (let j = 0; j < array.length; j++) {
            if(array[i]==array[j]){
                count++
            } 
        }
        if(count > countMax){
            countMax = count
            most = array[i]
        }
        
    }
    return most
}
console.log(mostFrequentElemen([1, 2, 3, 2, 2, 4, 5, 2]));
console.log(mostFrequentElemen(['a', 'b', 'c', 'a', 'b', 'a']));


// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortOfArray(array) {
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length-1; j++) {
            if(array[j].age > array[j+1].age){
                let temp = array[j]
                array[j] = array[j+1]
                array[j+1] = temp
            }
            
        }
        
    }
    return array
}
let array=[{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
console.log(sortOfArray(array));


// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

function firstNonRepeating(array){
    for (let i = 0; i < array.length; i++) {
        let count = 0
        for (let j = 0; j < array.length; j++) {
            if(array[i] == array[j]){
                count++
            }
            
        }  
        if(count == 1){
            return array[i]
        }
    }
    return null
}
console.log(firstNonRepeating("swiss"));
console.log(firstNonRepeating("aabbcc"));


// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDifference(array1,array2) {
    let result = []
    for (let i = 0; i < array1.length; i++) {
        let found = false
        for (let j = 0; j < array2.length; j++) {
            if(array1[i] == array2[j]){
                found=true
            }
            
        }
        if(found == true){
            continue
        }
        result[result.length] = array1[i]
    }
    for (let i = 0; i < array2.length; i++) {
        let found = false
        for (let j = 0; j < array1.length; j++) {
            if(array2[i] == array1[j]){
                found=true
            } 
        }
        if(found == true){
            continue
        }
        result[result.length] = array2[i]
    }
    return result
}
console.log(symmetricDifference([1, 2, 3], [3, 4, 5]));
