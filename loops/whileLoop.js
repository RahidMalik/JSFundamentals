// let i = 1;              // Start (loop ke bahar)

// while (i < 10) {        // Condition
//     console.log(i);       // Body
//     i++;                  // Update (andar, bhool gaye to infinite loop)
// };


// let dice = 0;
// while (dice !== 5) {
//     dice = Math.random() * 5
//     console.log(dice)
// };
// while (condition) {
//   // code runs repeatedly
// }


// let number = 3;

// while (number < 10) {
//     console.log(number);
//     number++
// };


// let total = 0;
// let amount = 1;
// while (total < 100) {
//     total += amount;
//     amount++
// }
// console.log(total);

//^ don't need to write prompt at every where
// let password = "";
// while (password < 8) {
//     password = prompt("Enter correct password & at least 8 characters:")
// };

// console.log("password accept");

// if (password < 8) {
//     prompt("enter pass at least 8 char:")
// }

// const tasks = ["Send email", "Update profile", "Generate report"];

// while (tasks.length > 0) {

//     const task = tasks.pop();

//     console.log('====================================');
//     console.log(task); // first two values only thred is deleted
//     console.log('====================================');
// }

// let attempts = 0;
// let success = false;

// while (!success && attempts < 3) {
//     const res = Math.random() > 0.5;
//     attempts++
//     success = res;
//     console.log('====================================');
//     console.log(`Attempt ${attempts}: ${success ? "Success" : "Failed"}`);
//     console.log('====================================');
// }


// let attempts = 3;

// for (let atpt = 1; atpt <= attempts; atpt++) {
//     try {
//         const res = await fetch("example/api");
//         if (!res.ok) {
//             throw new Error(`HTTP error${res.status}`);
//         }
//         const data = await res.json();
//         return data;
//     } catch (error) {
//         console.log(`Attmpt: ${atpt} failed`);
//         if (atpt === attempts) {
//             throw error
//         }

//         await new Promise(resolve => setTimeout(resolve, 100));
//     }
// }