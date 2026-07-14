import fs from "fs"

const ws = fs.createWriteStream("./product.txt")
ws.write("Apple\n")
ws.write("Charger\n")
ws.write("Cable\n")
ws.end()