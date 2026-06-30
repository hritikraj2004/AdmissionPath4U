require("dotenv").config();
const express = require("express");
const cors = require("cors");
require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("../admissionpath4u-clone/pages"));
app.use("/css", express.static("../admissionpath4u-clone/css"));
app.use("/js", express.static("../admissionpath4u-clone/js"));
app.use("/images", express.static("../admissionpath4u-clone/images"));

app.use("/api/inquiries", require("./routes/inquiries.routes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
