import express from "express";
import cors from "cors";

import { fileURLToPath } from "url";
import path, { dirname } from "path";
import fs from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

let experiences = [];
let feedbacks = [];

/**
 * Fetch data from JSON file and store in memory (simulating a database)
 */
try {
    const data = await fs.readFile(
        path.join(__dirname, "data", "experiences.json"),
        "utf-8"
    );
    experiences = JSON.parse(data);

    console.log("Experiences loaded successfully");
} catch (error) {
    console.error("Error loading experiences:", error);
    process.exit(1);
}

try {
    const data = await fs.readFile(
        path.join(__dirname, "data", "feedback.json"),
        "utf-8"
    );
    feedbacks = JSON.parse(data);

    console.log("Feedback loaded successfully");
} catch (error) {
    console.error("Error loading feedback:", error);
    process.exit(1);
}


const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(express.json());

/**
 * Submits feedback for a specific experience
 * @param {Number} expid 
 * @param {String} name 
 * @param {String} feedback 
 */
function submitFeedback(expid, name, feedback) {
    // Replicate a database ID auto-increment based on array length
    let id = feedbacks.length > 0 ? feedbacks[feedbacks.length - 1].id + 1 : 999; 

    // Store feedback in memory
    feedbacks.push({ id, name, expid, feedback });

    console.log("Feedback submitted:", { id, name, feedback });
}

// endpoints
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get("/api/experiences", (req, res) => {
    console.log("backend: /api/experiences called");

    res.json(experiences);
});

app.get("/api/feedback/", (req, res) => {
    console.log("backend: /api/feedback called");

    res.json(feedbacks);
});

// POST method
app.post("/api/feedback/", (req, res) => {
    console.log("backend: /api/feedback POST called with data:", req.body);
    const { id, name, feedback } = req.body;

    // Basic validation
    if (!id || !name || !feedback) {
        return res.status(400).json({ error: "Missing required fields" });
    }
    else if (typeof id !== "number" || typeof name !== "string" || typeof feedback !== "string") {
        return res.status(400).json({ error: "Invalid data types" });
    }
    else if (experiences.find(exp => exp.id === id) === undefined) {
        return res.status(400).json({ error: "Experience with given ID does not exist" });
    }
    else if (name.trim() === "" || feedback.trim() === "") {
        return res.status(400).json({ error: "Name and feedback cannot be empty" });
    }

    submitFeedback(id, name, feedback);

    res.json({ result: "Feedback submitted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});