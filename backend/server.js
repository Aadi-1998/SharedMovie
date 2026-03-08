const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync("../key.pam"),
  cert: fs.readFileSync("../cert.pam")
};

const server = https.createServer(options, (req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hi");
});

server.listen(3008, () => {
  console.log("Hi m running");
});