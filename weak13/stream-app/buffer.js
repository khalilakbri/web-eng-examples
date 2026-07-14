const b1 = Buffer.from("Hello")

console.log(b1)
console.log(b1.toString())

const b2 = Buffer.alloc(10)

b2.write("Hi")
b2.write("dear")

// console.log(b2.toString())
console.log(b2.toString())