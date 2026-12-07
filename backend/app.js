import express from "express";
import cors from "cors";

import bookRoutes from "./routes/bookRoute.js";
import studentRoutes from "./routes/studentRoute.js";
import pool from "./config/db.js";

let corsOptions = {
    origin: [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
    ]
};
// create express app
const app = express();

// to parse incoming data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));

app.use('/book', bookRoutes);
app.use('/student', studentRoutes);

// 404 handler for unmatched routes
app.use((req, res) => {
    res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Global error handler (always returns JSON, never HTML)
app.use((err, req, res, next) => {
    console.error("Server Error:", err);
    res.status(err.status || 500).json({
        error: err.message || "Internal Server Error"
    });
});

const port = 3000;
app.listen(port, async () => {
    console.log(`listening to port ${port}...`);
    try {
        const connection = await pool.getConnection();
        console.log("Database connected successfully to library_db!");
        connection.release();
    } catch (dbErr) {
        console.error("Database connection warning:", dbErr.message);
        console.error("Check if MySQL is running in XAMPP and library_db exists.");
    }
});

export default app;
