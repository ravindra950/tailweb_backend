const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/Config/database");

dotenv.config();

const app = express();

/* Database Connection*/
connectDB();

/* Global Middlewares */
app.use(cors());
app.use(express.json());

/*  Routes*/
app.use("/api/auth", require("./src/Routes/auth"));
app.use("/api/teacher", require("./src/Routes/teacher"));
app.use("/api/student", require("./src/Routes/student"));

/*  Check */
app.get("/", (req, res) => {
  res.send("Assignment Workflow API is running");
});


/* Global Error Handler  */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong"
  });
});

/*  Server*/
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
