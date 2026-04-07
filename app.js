// Reverse a string

function reverseString(reStr){
    let str = reStr.split('').reverse().join('')
    return str
}

let result = reverseString("hello")
console.log("result", result)

// Check Palindrome

function checkPalindrome(str){
    let checkStr = str.split('').reverse().join('')
    if (checkStr === str) {
        return true
    } else {
        return false
    }
}

let result2 = checkPalindrome("madam")
console.log("result2", result2);

// Find Largest number in array

let array = [1, 5, 3, 9, 2]

function findMax(...arr){
    // method 1
    let findMaxElement = Math.max(...arr)
    

    let getMax = arr.reduce((acc, max)=>{
        return acc > max ? acc : max
    }, arr[0])

    console.log("get max", getMax);
    

    return findMaxElement, getMax
    
}

let result3 = findMax(...array)
console.log("result3", result3);
