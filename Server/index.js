require('dotenv').config();
const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.Port || process.env.PORT;
const jsonFile = require("./db/users.json");

const clientsRoute = require("./routes/clients.routes");
const blogRoute = require("./routes/blog.routes");
const projRoute = require("./routes/project.routes");
const userRoute = require("./routes/user.routes");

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
app.get("/users", (req, res)=>{
  res.status(200).send(jsonFile)
})

app.use(projRoute);
app.use(blogRoute);
app.use(userRoute);
app.use(clientsRoute);



// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Start server
app.listen(port, () => {
  console.log("BenchMark Server is listening on port:", port);
});
