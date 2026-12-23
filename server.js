
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const issueRoutes = require("./routes/issueRoutes");
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/issues", issueRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        
        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });


app.get("/", (req, res) => {
    res.send("Mini Issue Tracker API is running!");
});
