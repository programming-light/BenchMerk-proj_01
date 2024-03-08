const express = require("express");
const app = express();
const cors = require("cors");

const port = process.env.Port || 3000;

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

app.use(projRoute);
app.use(blogRoute);
app.use(userRoute);
app.use(clientsRoute);

app.listen(port, () => {
  console.log("BenchMark Server is listening on port:", port);
});
