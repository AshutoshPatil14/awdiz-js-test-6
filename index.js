// Rotate String Comparison

// let str1 = "waterbottle";
// let str2 = "erbottlewat";

// function checkRotation(str1, str2) {
//   if (str1.length !== str2.length) {
//     return false;
//   } else if(str1.length === str2.length) {
//    for(let i=0; i<str1.length; i++){
//     if (str2.includes(str1[i])) {
//         return true
//     }
//    }
//   }
// }

// console.log(checkRotation(str1, str2))

//  Longest Substring Without Repeating Characters

str1 = "pwwkew";

function longestSubstring(str) {
  let arr = [];
  for (let i = 0; i < str.length; i++) {
    if (!arr.includes(str[i])) {
      arr.push(str[i]);
    }

    

    // }else if (arr.includes(str[i])){
    //     arr.length = 0
    //     arr.push(str[i])
    //     continue
    // }
    // if (str[i]==str[i+1]) {
    //     return str[i]
    // }
  }
  console.log(arr.join(""))
  return arr.length;
}

console.log(longestSubstring(str1));
