const fs = require('fs');

// in this problem we have sequence and give input (instruction).
//  we have to return total distance robot walks with given instruction on our sequence

// when we loop thru sequence we can start again by reseting the index to 0
// this method is called: circular indexing  using % symbol.


// given sequence
const sequence = "roygbv";

// Returns the total number of steps the robot walks for a given input.
function distance(program) {
    let count = 0;
    let seq_pointer = 0;

    // Go through the program one letter at a time.
    for (const ch of program) {
        // Ignore any letter that isnt a color. without this the loop would run forever
        if (!sequence.includes(ch)) continue;

        // do...while runs the body at least once before checking the condition.
        // this is useful for us because robot moves once even if the color is beside him
        do {
            // my first aproach was check if it reached given num and then reset to 0,
            // but that aproiach was skipping the last one so then i found this statement
            // that uses % to reset 5 to 0. 
            seq_pointer = (seq_pointer + 1) % sequence.length;
            // Each move is one step.
            count++;
        // Keep moving while the color were on isnt the one the instruction asked for.
        } while (ch !== sequence[seq_pointer]);
    }

    // After all instructions, return the total distance.
    return count;
}
// some inputs that puzzle gave us to test:
console.assert(distance("roygbv") === 11);
console.assert(distance("vbgyor") === 30);
console.assert(distance("vvvvvv") === 35);


// read from file and remove any whitespace
const input = fs.readFileSync('input.txt', 'utf8').trim();
console.log(distance(input));
// answer is 3242
