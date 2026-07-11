const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Upload Storage
const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(null, "uploads");

    },

    filename: (req, file, cb) => {

        const fileName =
            Date.now() + path.extname(file.originalname);

        cb(null, fileName);

    }

});

const upload = multer({
    storage: storage
});

// Home Route
app.get("/", (req, res) => {

    res.send("🚀 Multi Social Uploader Server Running");

});

// Upload Route
app.post("/upload", upload.array("media"), (req, res) => {

    res.json({
        success: true,
        message: "Files Uploaded Successfully",
        files: req.files
    });

});

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server Running On Port ${PORT}`);

});