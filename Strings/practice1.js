// Q1. Reverse the String 
// Inbuild method

function reverseString1(str){
    if(!str || typeof str != 'string'){
        return ""
    }

    return str.split('').reverse().join('')
}

// console.log(reverseString1('Saurabh'))

function reverseString2(str){
   if(!str || typeof str != 'string'){
        return ""
    }
    let result='';
    for(let i=str.length-1;i>=0;i--){
        result+= str[i]
    }
    return result;
}

// console.log(reverseString2('Saurabh'))

function reverseString3(str){
    if(typeof str !=='string'){
        return 
    }
    if(str.length===1 || str.length===0){
        return str
    }

    return reverseString3(str.substring(1)) + str[0]
}

// console.log(reverseString3('saurabh'))

function reverseString4(str){
    if(typeof str !=='string'){
        return
    }

    let left=0;
    let right =str.length -1;
    const arr = str.split('');
    while(left<right){
        [arr[left],arr[right]] = [arr[right],arr[left]];
        left++;
        right--;
    }

    return arr.join('')
}

// console.log(reverseString4('saurabh'))

//Q2. Check Sring is Palindrome or not

function palindromeStr1(str){
    if(typeof str !=='string'){
        return
    }

    if(str.length<=1){
        return true;
    }
    const reverseStr = str.split('').reverse().join('');
    return reverseStr === str;
}

// console.log(palindromeStr1('madam'))

function palindromeStr2(str){
    if(typeof str !=='string'){
        return
    }
    if(str.length<=1){
        return str;
    }
    let left =0;
    let right = str.length-1;
    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }

        left++;
        right--;
    }

    return true;

}

// console.log(palindromeStr2('madam'));

//Q.3 Count the occurance of 'a' character in string

function countCharacterA(delimetere, str){
    if(typeof str !=='string'){
        return 
    }
    if(str===''){
        return 0;
    }

    let count =0;
    for(let i=0;i<str.length;i++){
        if(delimetere ===str[i]){
            count++;
        }
    }
    return count;
}

// console.log(countCharacterA('a','saurabh'))


//Q.4 Count the frequency of every Character

function freequencyOfChar(str){
    const obj={};
    for(let i=0;i<str.length;i++){
        if(obj[str[i]]){
            obj[str[i]]= obj[str[i]] +1
        }else{
            obj[str[i]]=1;
        }
    }
    for(const[ key, value] of Object.entries(obj)){
        console.log(`${key} : ${value}`)
    }
}

// freequencyOfChar('saurabh');

// Q.5 Remove Duplicate Character from String

function removeDuplicateCharacter(str){
    if(typeof str !='string'){
        return 
    }
    if(str.length ==0 || str.length ==1){
        return str;
    }

    const obj={};
    for(let i=0; i<str.length; i++){
        if(obj[str[i]]){
            obj[str[i]]=obj[str[i]] +1;
        }else{
            obj[str[i]]= 1
        }
    }
    let result=''
    for(let i =0;i<str.length;i++){
        if(obj[str[i]]){
            result = result  + str[i];
            obj[str[i]]=0;
        }
    }
    return result;
}
// this can be done in Single loop too.
// console.log(removeDuplicateCharacter('saurabh'));

function removeDuplicateCharacterUsingSet(str){

    if(typeof str !='string'){
        return 
    }
    if(str.length ==0 || str.length ==1){
        return str;
    }

    const set = new Set(str);
    return [...set].join("");

}

// console.log(removeDuplicateCharacterUsingSet('testingg'))

// Q.6 Check whether two strings are Anagram or not.

function isAnagram(str1, str2){
    if(typeof str1 !=='string' || typeof str2 !=='string'){
        return
    }

    if(str1.length != str2.length ){
        return false;
    }
    str1 = str1.toLowerCase();
    str2 = str2.toLowerCase();
    const obj = {};

    for(let char of str1){
        if(obj[char]){
            obj[char]= obj[char]+1;
        }else{
            obj[char] =1;
        }
    }

    for(let char of str2){
        if(obj[char]){
            obj[char] = obj[char] -1
        }else{
            return false
        }

    }


    return true;
}

// console.log(isAnagram('LISTEN', 'SILENT'))


// Q.7 How to Capitalize the first letter of Word

function capitalizeFirstWord(str){
    if( typeof str !=='string' || !str){
        return
    }

    const firstChar = str[0].toUpperCase();
    return firstChar + str.substring(1)
}

console.log(capitalizeFirstWord('saurabh'))

// Q.8 Capitalize fist character of every Word in the Sentence

function capitalizeFirstWordOfSentence(sentence){
    if(typeof sentence !='string' || !sentence){
        return ''
    }
    const arr = sentence.split(' ');
    let result =''
    for(let word of arr){
        result = result + word[0].toUpperCase() + word.slice(1) + " "
    }
    return result;
}

// console.log(capitalizeFirstWordOfSentence('Saurabh, yes you can do it'))

// Q.9 Find the first non-repeating character in string


function nonRepeatingFirstCharacterUsingObject(str){
    if(typeof str!= 'string' || !str){
        return -1;
    }

    const obj={};

    for(let char of str){
        obj[char]=(obj[char] || 0) +1;
    }

    for(let char of str){
        if(obj[char]==1){
            return char
        }
    }

    return -1
}

// console.log(nonRepeatingFirstCharacterUsingObject('saurabhusb'))

//Q.10 How do you check string contains only digits ?

function isStringContainsNumber(str){
    if(typeof str !=='string' || !str){
        return 
    }
   
    for( let char of str){
        if(char<'0' || char>'9'){
            return false;
        }
    }

    return true;
}

// console.log(isStringContainsNumber('9876544'))
// console.log(isStringContainsNumber('A78773'))
// console.log(isStringContainsNumber('(&^^^5673'))


function isStringContainsNumberUsingRegex(str){
    if(typeof str !=='string' || !str){
        return 
    }

    return /^[0-9]+$/.test(str)
}

// console.log(isStringContainsNumberUsingRegex('5673678'))
// console.log(isStringContainsNumberUsingRegex('56736UUUYY'))
// console.log(isStringContainsNumberUsingRegex('(*&^%$'))

//Q.11 Count Words in sentence 

function countWordsInSentence(sentence){
    if(sentence==""  || typeof sentence !=='string' || !sentence){
        return 
    }

    const arr = sentence.trim().split(/\s+/);
    return arr.length
}

console.log(countWordsInSentence("My Name is  Saurabh"));

//Q.12 Find longest word in the sentence

function longestWord(sentence){
    if(sentence=="" || typeof sentence !=='string' || !sentence){
        return 
    }

    const arr = sentence.split(" ");
    let longest="";
    for(let word of arr){
        if(longest.length <=word.length){
            longest =word;
        }
    }
    return longest;
}

// console.log(longestWord('I love Javascript Programming'))

// Q.13 How do you find all occurrences of a substring in a string in JavaScript? (Including Overlapping occurance)

function allOccuranceUsingIndexMethod(sentence, sub){
    if(typeof sentence !='string' || typeof sub !='string'  || !sentence || !sub){
        return []
    }

    const indexes =[];
    let index=0;

    while((index=sentence.indexOf(sub,index))!=-1){
        console.log("56789==",index)
        indexes.push(index);
        index++
    }

    return indexes;
}

console.log(allOccuranceUsingIndexMethod('hello hello','hello'))