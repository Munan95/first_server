const http = require("http");
const path = require("path");
const fs = require("fs");

const d = path.join(__dirname, "data");

if (!fs.existsSync(d)) fs.mkdirSync(d);

const server = http.createServer((req, res) => {
    if (req.url == "/create") {
        fs.writeFile(path.join(d, "log.txt"), "Hello from node js", () => {
            console.log("File Created");
        });
        res.write("Create");
        res.end();
    } else if (req.url == "/update") {
        fs.appendFile(path.join(d, "log.txt"), "\nNew file added", () => {
            console.log("File Updated");
            res.write("Update");
            res.end();
        });
    } else if (req.url == "/delete") {
        fs.unlink(path.join(d, "log.txt"), () => {
            console.log("File Deleted");
            res.write("Delete");
            res.end();
        });
    } else {
        res.write(`<a href="/create">Create</a><a href="/update">Update</a><a href="/delete">Delete</a>`);
        res.end();
    }
});

server.listen(3001, () => {
    console.log("Server running in port 3001");
});