// Leet code problem: Majority Element
// Level : Easy
// Description: 
// Given an array nums of size n, return the majority element.The majority element is the element that appears more than ⌊n / 2⌋ times. 
// You may assume that the majority element always exists in the array.

// Example 1:
// Input: nums = [3,2,3]
// Output: 3

// Example 2:
// Input: nums = [2,2,1,1,1,2,2]
// Output: 2
 
// Constraints:
// n == nums.length
// 1 <= n <= 5 * 104
// -109 <= nums[i] <= 109
// The input is generated such that a majority element will exist in the array.
// Follow-up: Could you solve the problem in linear time and in O(1) space?

// Brute Force (your nested loops) 
// // not a method to use in production for large data sets
var majorityElement = function(nums){
    const n = nums.length;
    for (let i = 0; i < n; i++){
        let count = 0;
        for (let j = 0; j < n; j++){
            if(nums[j] == nums[i]){
                count++;
            }
        }
       // If count exceed n/2, nums[i] is the majority element
       if(count > n/2){
        return nums[i];
       }
    }
    return -1; // Should never be reached if majority element assumption holds
}



// More Efficient Alternative (for your understanding)
// You can use Boyer–Moore Voting Algorithm to reduce time to O(n):
function majorityElement(nums) {
    let count = 0; // Start with count = 0. count tracks how strongly the current candidate is supported.
    let candidate = null; // candidate will hold the currently considered majority element.

    for (const num of nums) { // Loop once over every element num in the array nums.
        if (count === 0) {
            candidate = num;  // If there is currently no candidate (or the previous candidate's support dropped to zero),
                             // pick the current element as the new candidate.
        }
        count += (num === candidate) ? 1 : -1; // If the current element equals the candidate, increment count (it supports the candidate). 
                                            // Otherwise decrement count (it opposes it). This is the “voting” step.
    }

    return candidate; // After one full pass, return the candidate. If a majority element (> n/2 occurrences) exists, this will be it.
};

// Dry run (example)
// nums = [2, 2, 1, 1, 1, 2, 2] (n = 7, majority is 2 because it appears 4 times)

// Step-by-step:
// start: candidate = null, count = 0
// num=2: count==0 → candidate=2; count += 1 → count=1
// num=2: num===candidate → count=2
// num=1: not equal → count=1
// num=1: not equal → count=0
// num=1: count==0 → candidate=1; count=1
// num=2: not equal → count=0
// num=2: count==0 → candidate=2; count=1
// end → candidate = 2 (correct)

// Why it works — intuition & quick proof sketch
// Think of each candidate match as a +1 vote and each non-match as a -1 vote. When you pair a candidate occurrence with a non-candidate occurrence, 
// they cancel.
// If some element appears more than half the time, it cannot be fully canceled by other elements — after all cancelations, that element remains.
// More formal: if M is majority (> n/2), every time M is paired with some other element you still have leftover occurrences of M unpaired. 
// The algorithm effectively cancels pairs of distinct elements; what's left (if majority exists) is the majority element.

// Complexity
// Time: O(n) — single pass.
// Space: O(1) — only two variables (candidate, count).

// When to use it (good fits)
// You need the element that occurs strictly more than n/2 times (majority).
// You need a fast, memory-cheap, single-pass solution — e.g., streaming data, very large arrays, or constrained environments.
// You want an online algorithm that can be applied as elements arrive (stream processing).

// When not to use it / limitations
// If there is no guarantee of a majority (> n/2), the returned candidate may not actually be a majority. 
// (So if the problem doesn't guarantee majority, you must verify.)
// It only finds a > n/2 majority. For other thresholds (e.g., top-k frequent elements or > n/3), 
// you need algorithmic variants (e.g., generalized Boyer–Moore for k).
// If you need the counts of every element or a frequency map, this is not suitable.
// Not parallel-friendly out of the box (though you can combine local results carefully).

// Practical uses / examples
// LeetCode 169 style problems (majority element guaranteed).
// Real-time analytics where you want to know the current dominant item in a stream (e.g., most frequent event type if it dominates).
// Resource-limited devices where O(1) memory matters.

// Final quick summary
// Method: Boyer–Moore Voting Algorithm.
// Why: cancels opposing pairs so a true majority remains.
// Use when: majority (> n/2) is guaranteed or when you can verify afterwards; great for single-pass streaming and O(1) memory.
// Don’t use: when you need exact frequencies for all items, different thresholds, or if the majority isn't guaranteed (unless you verify).

var majorityElement = function(nums) {
    let ans = nums[0]; // Start by assuming the first element (nums[0]) is the majority element.
    let count = 1; // count = 1 means we’ve seen it once so far. Example: nums = [3, 2, 3] → ans = 3, count = 1

    for (let i = 1; i < nums.length; i++) { // Start from the second element (index 1) and go through each one.

        if (count == 0) {  // If count reaches 0, it means the previous candidate got "cancelled out" by other numbers. 
            ans = nums[i]; // So we pick a new candidate — the current number (nums[i]). Reset count = 1 since we’re now voting for this new candidate.
            count = 1;     // Think of it like an election: "If no one currently leads (count = 0), the current person starts leading."
        }  
        else if (ans === nums[i]) count++; // If the current element matches the candidate, increase the count (another “vote” for the candidate).
        else count--; // If the current element is different, decrease the count (a vote against the current candidate).
    }

    return ans; // After processing all numbers, the variable ans holds the majority element. (If a majority element exists — which is assumed in the problem — it will always be correct.)
};
// this version is also based on the Boyer–Moore Voting Algorithm, but written in a slightly different style (a bit more compact and efficient).

// Summary Table
// | Concept              | Description                                        |
// | -------------------- | -------------------------------------------------- |
// | **Algorithm Name**   | Boyer–Moore Voting Algorithm                       |
// | **Goal**             | Find the majority element (> n/2 times)            |
// | **Time Complexity**  | O(n)                                               |
// | **Space Complexity** | O(1)                                               |
// | **Steps**            | Pick candidate → Vote up/down → Replace if count=0 |
// | **Guarantee**        | Works if majority element exists                   |
// | **When to Use**      | Efficient majority detection with large input      |
// | **When Not to Use**  | When no majority guarantee (needs extra check)     |
