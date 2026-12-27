import fs from "fs";
const file = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + file, "latin1");
const output = data.replace(/[a-zA-Z]/g, c => String.fromCharCode(c.charCodeAt(0) ^ 32));
fs.writeFileSync("/output/" + file.slice(0, -3) + ".out", output, "latin1");
