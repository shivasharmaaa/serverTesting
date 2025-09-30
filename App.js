const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  if (url === "/") {
    fs.readFile("message.txt", (err, data) => {
      let fileData = data;
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html");
      res.end(`
        <h1>${fileData}</h1>
        <form action="/message" method="POST">
        <label>Name:</label>
        <input type="text" name="message">
        <button type="submit">Add</button>
        </form>
        `);
    });
  } else {
    if (url === "/message" && method === "POST") {
      const body = [];
      req.on("data", (chunk) => {
        body.push(chunk);
      });

      req.on("end", () => {
        const formValue = Buffer.concat(body).toString().split("=")[1];

        fs.writeFile("message.txt", formValue, (err) => {
          if (err) {
            console.log("some error is coming:", err);
          }
          res.statusCode = 302;
          res.setHeader("Location", "/");
          res.end();
        });
      });
    }
  }
});

const port = 8080;
server.listen(port, () => {
  console.log(`server is listening on ${port}`);
});
