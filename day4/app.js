import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Joi from "joi";
import pool from "./database/db.js";

const app = express();
const port = 3000;
const JWT_SECRET = 'lab4_secret_key';

// Middleware to verify JWT
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access token required' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });
        req.user = user;
        next();
    });
};

app.use(express.json());

// Init database route
app.get("/init-db", async (req, res) => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                username VARCHAR(30) NOT NULL UNIQUE,
                email VARCHAR(100) NOT NULL UNIQUE,
                password_hash VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        res.json({ message: "Database initialized successfully" });
    } catch (err) {
        console.error("Init DB Error:", err.message);
        res.status(500).json({ error: "Failed to initialize database" });
    }
});

app.get("/db-test", async(req,res) => {
    try {
         const [rows] = await pool.query("SELECT NOW() AS now");
    res.json({ success: true, time: rows[0].now });
    } catch (err) {
       console.error("DB Error:", err.message);
    res.status(500).json({ success: false, err: err.message });
    }
})

// Register route
app.post("/register", async (req, res) => {
    const schema = Joi.object({
        username: Joi.string().min(3).max(30).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required()
    });

    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { username, email, password } = req.body;

    try {
        // Check if user exists
        const [existingUser] = await pool.query("SELECT id FROM users WHERE email = ? OR username = ?", [email, username]);
        if (existingUser.length > 0) return res.status(400).json({ error: "User already exists" });

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert user
        await pool.query("INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)", [username, email, hashedPassword]);

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        console.error("Register Error:", err.message);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Login route
app.post("/login", async (req, res) => {
    const schema = Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().required()
    });

    const { error } = schema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email, password } = req.body;

    try {
        // Find user
        const [users] = await pool.query("SELECT id, username, email, password_hash FROM users WHERE email = ?", [email]);
        if (users.length === 0) return res.status(400).json({ error: "Invalid credentials" });

        const user = users[0];

        // Check password
        const isValid = await bcrypt.compare(password, user.password_hash);
        if (!isValid) return res.status(400).json({ error: "Invalid credentials" });

        // Generate token
        const token = jwt.sign({ id: user.id, username: user.username, email: user.email }, JWT_SECRET, { expiresIn: '1h' });

        res.json({ message: "Login successful", token });
    } catch (err) {
        console.error("Login Error:", err.message);
        res.status(500).json({ error: "Internal server error" });
    }
});

// Protected route
app.get("/profile", authenticateToken, (req, res) => {
    res.json({ message: "Welcome to your profile", user: req.user });
});

app.listen(port,() => {
    console.log(`app is run on port ${port}`);

} )
