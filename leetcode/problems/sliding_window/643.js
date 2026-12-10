// Problem: Maximum Average Subarray I
// Link: https://leetcode.com/problems/maximum-average-subarray-i/description/
// Diffcult: Easy


// description: we need to return the best subbarray that is k size 
// and has the biggest average.

// approach: classical fixed sliding window variation.

const nums = [1, 12, -5, -6, 50, 3];
const k = 4;
// define current window sum
let windowSum = 0;
// define best withb neg infinity for first copare of windoesum to be bigger than best
let best = -Infinity
// iterater throough array
for (let right = 0; right < nums.length; right++) {
    // add the number to our current sum
    windowSum += nums[right];
    // when we reach to the max size of subarray
    if (right >= k - 1) {
        // we compare and replace the best wityh current best
       best = Math.max(best, windowSum / k);
        // we remove the last element to maintain fixed window
        windowSum -= nums[right - k + 1]
    }
}
// return the num
console.log(best)

// time complexity o^n, space o(1)



