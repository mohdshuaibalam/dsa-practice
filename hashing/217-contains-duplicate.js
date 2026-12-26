const nums = [1, 2, 3, 1];

var containsDuplicate = function(nums) {
    const seen = new Set();

    for(let i = 0; i < nums.length; i++) {
        if(seen.has(nums[i])) {
            return true;
        }
        seen.add(nums[i]);
    }
    return false;
};

const result = containsDuplicate(nums);
console.log(result); // Output: true