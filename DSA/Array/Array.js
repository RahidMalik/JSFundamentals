// // let arr = [10, 20, 30]
// // let n = 3
// // // for (let i = 0; i < n; i++) {
// // //     console.log(arr[i]);
// // // }


// // for (let i = 0; i < n; i++) {
// //     for (let j = 0; j < n; j++) {
// //         console.log(arr[i], arr[j]);
// //     }
// // }

// // const arr = [1, 3, 4, 6, 9];

// // let left = 0;                  // pehli ungli: shuru par
// // let right = arr.length - 1;    // doosri ungli: aakhir par (index 4)

// // while (left < right) {
// //     console.log(arr[left], arr[right]);
// //     left++;     // left ek qadam aage
// //     right--;    // right ek qadam peeche
// // }

// const array = [1, 3, 4, 6, 9];

// let left = 0
// let right = array.length - 1
// while (left < right) {
//     const sum = array[left] + array[right]
//     if (sum === 7) {
//         console.log(array[left], array[right])
//     }
//     if (sum < 7) left++
//     else right--
// }

// // output
// // 1 6
// // 3 4

// // Reverse
// const arr = [1, 2, 3, 4, 5];
// let left = 0, right = arr.length - 1;

// while (left < right) {
//     [arr[left], arr[right]] = [arr[right], arr[left]]; // swap
//     left++;
//     right--;
// }
// console.log(arr); // [5, 4, 3, 2, 1]



// 1. Ek dabba
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// 2. Chain ka manager
class LinkedList {
    constructor() {
        this.head = null;   // shuru mein list khali
    }

    // Aakhir mein add
    append(data) {
        const newNode = new Node(data);

        if (this.head === null) {       // list khali hai
            this.head = newNode;
            return;
        }

        let current = this.head;
        while (current.next !== null) { // aakhri node tak chalo
            current = current.next;
        }
        current.next = newNode;         // aakhri ke baad jodo
    }

    // Print
    print() {
        let current = this.head;
        while (current !== null) {
            console.log(current.data);
            current = current.next;
        }
    }
}

// Use
const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.print();   // 10 20 30