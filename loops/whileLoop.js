// let i = 1;              // Start (loop ke bahar)

// while (i < 10) {        // Condition
//     console.log(i);       // Body
//     i++;                  // Update (andar, bhool gaye to infinite loop)
// };


let dice = 0;
while (dice !== 5) {
    dice = Math.random() * 5
    console.log(dice)
}