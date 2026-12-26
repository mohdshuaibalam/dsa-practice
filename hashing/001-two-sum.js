const nums = [2, 7, 11, 15];
const target = 9;

const twoSum = function (nums, target) {
    const seen = new Map();

    for(let i = 0; i < nums.length; i++) {
        const need = target - nums[i];

        if(seen.has(need)) {
            return [seen.get(need), i]
        }

        seen.set(nums[i], i)
    }
}

const result = twoSum(nums, target);
console.log(result); // Output: [0, 1]