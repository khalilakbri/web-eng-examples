import { describe } from "mocha"
import { expect } from "chai"

function add(a,b){
    return a+b
}

// write test suite
describe("Testing Add function",()=>{
    it("Should two number correctly",()=>{
        const result = add(4,7)
        expect(result).to.equal(11)
    })

    it("Should handle negative number",()=>{
        const result = add(-5,13)
        expect(result).to.equal(8)
    })
})