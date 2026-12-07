class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        let combined = position.map((p,i) => [p, speed[i]])
        combined.sort((a,b) => b[0] - a[0])
        let stack = []
        for(let i = 0; i < combined.length; i++){
            const distance = target - combined[i][0]
            const time = distance/combined[i][1]
            if(stack.length === 0 || time > stack[stack.length-1]){
                stack.push(time)
            }
        }
        return stack.length
    }
}
