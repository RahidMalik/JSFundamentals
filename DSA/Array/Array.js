// let arr = [10, 20, 30]
// let n = 3
// // for (let i = 0; i < n; i++) {
// //     console.log(arr[i]);
// // }


// for (let i = 0; i < n; i++) {
//     for (let j = 0; j < n; j++) {
//         console.log(arr[i], arr[j]);
//     }
// }

const arr = [1, 3, 4, 6, 9];

let left = 0;                  // pehli ungli: shuru par
let right = arr.length - 1;    // doosri ungli: aakhir par (index 4)

while (left < right) {
    console.log(arr[left], arr[right]);
    left++;     // left ek qadam aage
    right--;    // right ek qadam peeche
}