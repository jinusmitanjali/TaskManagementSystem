const taskRoutes = require("./routes/taskRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);

// Connect MongoDB
connectDB();

// Test API
app.get("/", (req, res) => {
    res.send("Task Management API is running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
