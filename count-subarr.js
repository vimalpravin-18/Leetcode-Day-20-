var countSubarrays = function(nums, minK, maxK) {
    let count = 0;
    let min_i = -1, max_i = -1, bad_i = -1;

    for (let i = 0; i < nums.length; i++) {
        if (nums[i] < minK || nums[i] > maxK) {
            bad_i = i;
        }
        if (nums[i] == minK) min_i = i;
        if (nums[i] == maxK) max_i = i;

        count += Math.max(0, Math.min(min_i, max_i) - bad_i);
    }

    return count;
};
