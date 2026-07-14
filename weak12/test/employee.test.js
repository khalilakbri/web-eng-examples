import app from "../app.js";
import supertest from "supertest";

import { describe } from "mocha";
import { expect } from "chai";

describe("Testing Employee API routes",()=>{
    it("Should return 200 status code", async ()=>{
        const response = await supertest(app)
                        .get("/api/employees")

        expect(response.status).to.equal(200)
    })

    it("should return 201 status code",async()=>{
        const response = await supertest(app)
                        .post("/api/employees")
                        .send({
                            name:"Ali",
                            id:203,
                            dept:"BCS"
                        })
        expect(response.status).to.equal(201)
    })

    it("should handle exception of not sending data", async()=>{
        try{
            const response = await supertest(app)
                        .post("/api/employees");

        }catch(err){
            expect(err.message).to.equal("Provide data")
        }
    })
})