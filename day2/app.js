const http = require("http");
const fs = require("fs/promises");

const port = 3000;
const filePath = "./users.json";

//  read users
async function readData() {
  try {
    const fileData = await fs.readFile(filePath, "utf-8");
    return JSON.parse(fileData);
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

// write users
async function writeData(data) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");

  // GET all users
  if (req.method === "GET" && req.url === "/users") {
    const users = await readData();
    return res.end(JSON.stringify(users));
  }

  // GET one user
  if (req.method === "GET" && req.url.startsWith("/users/")) {
    const id = req.url.split("/")[2];
    const users = await readData();
    const user = users.find((u) => u.id === +id);
    if (!user) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ message: "User not found" }));
    }
    return res.end(JSON.stringify(user));
  }

  //  add user
  if (req.method === "POST" && req.url === "/users") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", async () => {
      const { name } = JSON.parse(body);
      const users = await readData();
      const newUser = { id: Date.now(), name };
      users.push(newUser);
      await writeData(users);
      res.statusCode = 201;
      res.end(JSON.stringify(newUser));
    });
    return;
  }

  // PUT edit user
  if (req.method === "PUT" && req.url.startsWith("/users/")) {
    const id = req.url.split("/")[2];
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", async () => {
      const { name } = JSON.parse(body);
      const users = await readData();
      const user = users.find((u) => u.id === +id);
      if (!user) {
        res.statusCode = 404;
        return res.end(JSON.stringify({ message: "User not found" }));
      }
      user.name = name;
      await writeData(users);
      res.end(JSON.stringify(user));
    });
    return;
  }

  // DELETE remove user
  if (req.method === "DELETE" && req.url.startsWith("/users/")) {
    const id = req.url.split("/")[2];
    const users = await readData();
    const index = users.findIndex((u) => u.id === +id);
    if (index === -1) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ message: "User not found" }));
    }
    const removedUser = users.splice(index, 1)[0];
    await writeData(users);
    return res.end(JSON.stringify(removedUser));
  }

  // default response
  res.statusCode = 404;
  res.end(JSON.stringify({ message: "Not Found" }));
});

server.listen(port, () => {
  console.log(`Server running at port ${port}`);
});
