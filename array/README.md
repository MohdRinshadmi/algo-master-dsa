
## Majority Element Problem

**Problem:**
Given an array, find the element that appears more than half the time (the majority element). You can assume such an element always exists.

### How I Solved It

#### 1. Brute Force (Simple, but Slow)
- Check every number and count how many times it appears.
- If a number appears more than n/2 times, that's our answer!
- **Good for learning, but not for big arrays.**

#### 2. Boyer–Moore Voting Algorithm (Fast & Smart)
- Go through the array once, keeping track of a "candidate" and a "count".
- If count drops to zero, pick a new candidate.
- At the end, the candidate is the majority element.
- **Super efficient:** Only one pass, and uses very little memory.

### Why Two Methods?
- The brute force way helps you understand the problem.
- The Boyer–Moore method is what you'd use in real interviews or big projects.

**Check out the code in `MajorityElement.js` for both solutions and comments explaining each step!**
