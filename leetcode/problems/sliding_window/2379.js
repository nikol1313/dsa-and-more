// Problem: Minimum Recolors to Get K Consecutive Black Blocks 
// Link: https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/
// Difficulty: Easy 

// Description: we get the array of colors either W or B
// we also get the k which is the size of subarray.
// we need to return the minimum number of operations
// needed to turn the k size block into full black 

// Aproach: classical sliding window, slide through array and for each window count
// how many of the colors are white and return the minimum amount which is the answer

const blocks = "WBBWWBBWBW";
const k = 7;

let curr = '';
let count = 0;
let best = +Infinity;

for (let right = 0; right < blocks.length; right++) {
    curr += blocks[right];
    if (right >= k - 1) {\
        // count the color W
        for (let char of curr) {
            if (char === 'W') {
                count++;
            }
        }
        best = Math.min(best, count)
        count = 0;
        // use the splice method because in js the strings are immutable
        curr = curr.slice(1)
    }
}
console.log(best)
