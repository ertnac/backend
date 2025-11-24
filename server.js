const express = require("express");
const cors = require("cors");

const inquiryRoutes = require("./routes/inquiryRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", inquiryRoutes);

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});  