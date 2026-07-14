import fs from "fs"

const rstream = fs.createReadStream("./user.txt")

const wstream = fs.createWriteStream("./user-copy.txt")

rstream.pipe(wstream)