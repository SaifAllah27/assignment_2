const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(__dirname, "user.json");

function readUsers() {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function saveUsers(users) {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
}

function sendResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        "Content-Type": "application/json"
    });

    res.end(JSON.stringify(data));
}

function getBody(req, res, callback) {
    let body = "";

    req.setEncoding("utf8");

    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
        let data;

        try {
            data = JSON.parse(body);
        } catch (err) {
            return sendResponse(res, 400, {
                message: "Invalid JSON."
            });
        }

        if (!data || typeof data !== "object" || Array.isArray(data)) {
            return sendResponse(res, 400, {
                message: "Invalid request body."
            });
        }

        callback(data);
    });
}


// q1
function addUser(req, res) {
    getBody(req, res, (newUser) => {

        const users = readUsers();
        let newId = 1;

        if (!newUser.name || !newUser.email ||
            typeof newUser.age !== "number") {
            return sendResponse(res, 400, {
                message: "Name, age and email are required."
            });
        }

        for (const id in users) {
            if (users[id].email === newUser.email) {
                return sendResponse(res, 409, {
                    message: "Email already exists."
                });
            }

            if (Number(id) >= newId) {
                newId = Number(id) + 1;
            }
        }

        users[newId] = {
            id: newId,
            name: newUser.name,
            age: newUser.age,
            email: newUser.email
        };

        saveUsers(users);

        sendResponse(res, 201, {
            message: "User added successfully."
        });
    });
}


// Question 2

function updateUser(req, res, id) {
    getBody(req, res, (newData) => {

        const users = readUsers();

        if (!Object.hasOwn(users, id)) {
            return sendResponse(res, 404, {
                message: "User ID not found."
            });
        }

        if (newData.email !== undefined) {
            for (const otherId in users) {
                if (otherId !== id &&
                    users[otherId].email === newData.email) {
                    return sendResponse(res, 409, {
                        message: "Email already exists."
                    });
                }
            }
        }

        if (newData.name !== undefined) {
            users[id].name = newData.name;
        }

        if (newData.age !== undefined) {
            users[id].age = newData.age;
        }

        if (newData.email !== undefined) {
            users[id].email = newData.email;
        }

        saveUsers(users);

        sendResponse(res, 200, {
            message: "User updated successfully."
        });
    });
}


// Question 3

function deleteUser(req, res, id) {
    const users = readUsers();

    if (!Object.hasOwn(users, id)) {
        return sendResponse(res, 404, {
            message: "User ID not found."
        });
    }

    delete users[id];

    saveUsers(users);

    sendResponse(res, 200, {
        message: "User deleted successfully."
    });
}


// Question 4

function getAllUsers(req, res) {
    const users = readUsers();

    sendResponse(res, 200, Object.values(users));
}


// Question 5

function getUserById(req, res, id) {
    const users = readUsers();

    if (!Object.hasOwn(users, id)) {
        return sendResponse(res, 404, {
            message: "User ID not found."
        });
    }

    sendResponse(res, 200, users[id]);
}




const server = http.createServer((req, res) => {

    const method = req.method;
    const url = req.url;

    if (url === "/user") {

        if (method === "POST") {
            return addUser(req, res);
        }

        if (method === "GET") {
            return getAllUsers(req, res);
        }
    }

    if (url.startsWith("/user/")) {

        const id = url.slice(6);

        if (/^\d+$/.test(id)) {

            if (method === "PATCH") {
                return updateUser(req, res, id);
            }

            if (method === "DELETE") {
                return deleteUser(req, res, id);
            }

            if (method === "GET") {
                return getUserById(req, res, id);
            }
        }
    }

    sendResponse(res, 404, {
        message: "Route not found."
    });
});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});