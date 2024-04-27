require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
const cors = require("cors");
const port = process.env.Port || process.env.PORT;
const jsonFile = require("./src/db/users.json");
// routes files
const clientsRoute = require("./src/routes/clients.routes");
const blogRoute = require("./src/routes/blog.routes");
const projRoute = require("./src/routes/project.routes");
const userRoute = require("./src/routes/user.routes");

app.use(cors())
app.use(express.json())
const url = process.env.API_URL
mongoose.connect("mongodb://localhost:27017/Benchmark", { useNewUrlParser: true, useUnifiedTopology: true }).then(() => console.log("connected")).catch(e => console.log(e))
// MONGO DB COnnect

// main().catch((err) => console.log(err));

// async function main() {
//   try {
//     await mongoose.connect(process.env.MONGODB_URL);
//   } catch (error) {
//     console.log(error);
//   }
// }


app.get("/", (req, res) => {
  res.json({ message: "benchMark Server is running" });
});
app.get("/users", (req, res) => {
  res.status(200).json(jsonFile)
})

app.use(`/api/v1/projects`, projRoute);
app.use(`/api/v1/blogs`, blogRoute);
app.use(`/api/v1/users`, userRoute);
app.use(`/api/v1/clients`, clientsRoute);



// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Something went wrong!');
});

// Start server
app.listen(port, () => {
  console.log("BenchMark Server is listening on port:", port);
});
