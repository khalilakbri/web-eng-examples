import { describe } from "mocha"
import { expect } from "chai"

const add = (a,b)=>{
    const promise = new Promise((res,rej)=>{
        if(typeof(a)=="number" && typeof(b)=="number"){
            res(a+b)
        }else{
            rej("Provide only number")
        }
    })

    return promise
}

describe("Testing Promise",()=>{
    it("should return add of two numbers",async()=>{
        const result = await add(4,6)
        expect(result).to.equal(10)
    })

    it("should handle string error as a number",async()=>{
        try{
            const result = await add("2",6)
        }catch(err){
            expect(err).to.equal("Provide only number")
        }
    })
})