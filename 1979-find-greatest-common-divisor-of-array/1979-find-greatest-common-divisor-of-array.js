/**
 * @param {number[]} nums
 * @return {number}
 */
var findGCD = function(nums) {
    
        let min = nums[0];
        let max = nums[0];

        for (let i = 1; i < nums.length; i++) {

            if (nums[i] < min) {
                min = nums[i];
            }

            if (nums[i] > max) {
                max = nums[i];
            }
        }

        while (max != 0) {
            let rem = min % max;
             min = max;
            max = rem;

        }
        return min;
};