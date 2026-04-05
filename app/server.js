const express = require("express");
const app = express();
const path =require("path");
app.use(express.static(path.join(__dirname,"../public")));

app.get("/api", (req, res) => {
  res.send("Hello from server 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});