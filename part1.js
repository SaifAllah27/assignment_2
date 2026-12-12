//Q1
function currentpath() {
    console.log({File: __filename, Dir: __dirname});
}
currentpath();

//Q2
const path = require("node:path");
function getfile(filePath) {
    return path.basename(filePath);
}
console.log(getfile("/user/files/report.pdf"));
//q3
function collectpath(obj) {
    const formattedPath = path.format(obj);
    return formattedPath;
}
const obj = {
    dir: "/folder",
    name: "app",
    ext: ".js"
};
console.log(collectpath(obj));
//Q4
function getExtension(filePath) {
    const extension = path.extname(filePath);
    return extension;
}
console.log(getExtension("/docs/readme.md"));
//Q5
function parsepath(filepath) {
    const parsedpath = path.parse(filepath);
    return {
        Name: parsedpath.name,
        Ext: parsedpath.ext
    };
}
console.log(parsepath("/home/app/main.js"));
//q6
function checking(filepath) {
    const result = path.isAbsolute(filepath);
    return result;
}
console.log(checking("/home/user/file.txt"));
//q7
function joining(...segments) {
    const joinedpath = path.join(...segments);
    return joinedpath;
}
console.log(joining("src", "components", "App.js"));
//q8
function resolving(filepath) {
    const resolvedpath = path.resolve(filepath);
    return resolvedpath;
}
console.log(resolving("./index.js"));
//Q9
function jointwo(firstpath, secpath) {
    const joinedpath = path.join(firstpath, secpath);
    return joinedpath;
}
console.log(jointwo("/folder1", "folder2/file.txt"));
// Question 10
const fs = require("node:fs");
function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log("The file is deleted.");
        }
    });
}
deleteFile("./file.txt");
//Q11
function createfolder(folderpath) {
    fs.mkdirSync(folderpath, { recursive: true });
    console.log("Success");
}
createfolder("./newFolder");
//q12
const EventEmitter = require("node:events");
const emitter = new EventEmitter();
emitter.on("start", () => {
    console.log("Welcome event triggered!");
});
emitter.emit("start");
//q13
emitter.on("login", (username) => {
    console.log("User logged in: " + username);
});
emitter.emit("login", "Ahmed");
//Q14

function readfile(filepath) {
    const data = fs.readFileSync(filepath, "utf8");
    console.log(data);
}
readfile("./notes.txt");
//Q15
function writeFile(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.log(err);
        } else {
            console.log("File saved successfully");
        }
    });
}
writeFile("./async.txt", "Async save");
//Q16
function checkifexists(filepath) {
    const result = fs.existsSync(filepath);
    return result;
}
console.log(checkifexists("./notes.txt"));
//q17
const os = require("node:os");
function getOS() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}
console.log(getOS());
//Q18
function readchunks(filepath) {
    const readStream = fs.createReadStream(filepath, {
        encoding: "utf8",
        highWaterMark: 5
    });
    readStream.on("data", (chunk) => {
        console.log(chunk);
    });
    readStream.on("error", (err) => {
        console.log(err);
    });
}
readchunks("./big.txt");
//Q19
function copyFile(source, destination) {
    const readStream = fs.createReadStream(source);
    const writeStream = fs.createWriteStream(destination);
    readStream.pipe(writeStream);
    writeStream.on("finish", () => {
        console.log("File copied using streams");
    });

    readStream.on("error", (err) => {
        console.log(err);
        writeStream.destroy();
    });

    writeStream.on("error", (err) => {
        console.log(err);
        readStream.destroy();
    });
}
copyFile("./source.txt", "./dest.txt");
// Question 20
const zlib = require("node:zlib");
const { pipeline } = require("node:stream");
function compressFile(source, destination) {
    pipeline(
        fs.createReadStream(source),
        zlib.createGzip(),
        fs.createWriteStream(destination),
        (err) => {
            if (err) {
                console.log(err);
            } else {
                console.log("File compressed successfully");
            }
        }
    );
}
compressFile("./data.txt", "./data.txt.gz");