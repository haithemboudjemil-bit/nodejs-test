const express = require("express");
const mongoose = require("mongoose");

const app = express(); // server instance
const port = 3000;
const Article = require("./models/Article");

app.use(express.json()); //This line is a middleware in Express.js that tells your server to automatically parse incoming JSON request bodies.

// mongodb+srv://<db_username>:<db_password>@cluster0.ptyluhu.mongodb.net/?appName=Cluster0
mongoose
  .connect(
    "mongodb://haitem:MBZGW40cZfvgaFs1@ac-aolqphm-shard-00-00.ptyluhu.mongodb.net:27017,ac-aolqphm-shard-00-01.ptyluhu.mongodb.net:27017,ac-aolqphm-shard-00-02.ptyluhu.mongodb.net:27017/?ssl=true&replicaSet=atlas-xb622x-shard-0&authSource=admin&appName=Cluster0",
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.error("--Error connecting to MongoDB:", error);
  });

//===== articles end point
app.post("/articles", async (req, res) => {
  try {
    const newArticle = new Article();
    newArticle.title = req.body.title;
    newArticle.description = req.body.description;
    newArticle.author = req.body.author;
    await newArticle.save();
    res.json(newArticle);
  } catch (err) {}
});

app.get("/articles", async (req, res) => {
  try {
    const articles = await Article.find();
    res.json(articles);
  } catch (err) {}
});
// lunching the server
app.listen(port, () => {
  console.log(`http://localhost:${port}/`);
});
