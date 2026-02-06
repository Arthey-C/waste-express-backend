
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const axios = require("axios");
const FormData = require("form-data");

const app = express();
app.use(cors());

// Multer config
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Proxy endpoint
app.post("/predict", upload.single("image"), async (req, res) => {
  try {
    const formData = new FormData();
    formData.append("image", fs.createReadStream(req.file.path));

    const response = await axios.post(
      "http://192.168.0.108:8000/predict",
      formData,
      { headers: formData.getHeaders() }
    );

    fs.unlinkSync(req.file.path); // cleanup

    res.json(response.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Prediction failed" });
  }
});


app.listen(5000, "0.0.0.0", () => {
  console.log("🚀 Express running on port 5000");
});
