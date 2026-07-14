# brute force
class Solution:
    def runningSum(self, nums: List[int]) -> List[int]:
        arr=[0]*len(nums)
        arr[0]=nums[0]
        for i in range(len(nums)):
            arr[i]=arr[i-1]+nums[i]
        return arr
# optimal solution
class Solution:
    def runningSum(self, nums: List[int]) -> List[int]:
        
        for i in range(1,len(nums)):
            nums[i]=nums[i-1]+nums[i]
        return nums