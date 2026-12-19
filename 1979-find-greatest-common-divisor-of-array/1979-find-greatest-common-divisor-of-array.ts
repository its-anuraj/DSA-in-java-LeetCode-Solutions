function findGCD(nums: number[]): number {
    
        let min :number = nums[0];
        let max:number = nums[0];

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