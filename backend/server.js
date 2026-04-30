const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Snippet = require('./models/Snippet');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB සම්බන්ධ කිරීම (ඔයාගේ MongoDB URI එක මෙතනට දෙන්න)
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected!"))
    .catch(err => console.log(err));

// 1. අලුත් Snippet එකක් ඇතුළත් කිරීම (Create)
app.post('/api/snippets', async (req, res) => {
    try {
        const newSnippet = new Snippet(req.body);
        const savedSnippet = await newSnippet.save();
        res.status(201).json(savedSnippet);
    } catch (err) {
        res.status(500).json(err);
    }
});

// 2. සියලුම Snippets ලබා ගැනීම (Read)
app.get('/api/snippets', async (req, res) => {
    try {
        const snippets = await Snippet.find().sort({ createdAt: -1 });
        res.json(snippets);
    } catch (err) {
        res.status(500).json(err);
    }
});

// Search snippets by title
app.get('/api/snippets/search', async (req, res) => {
    const { query } = req.query;
    try {
        const snippets = await Snippet.find({
            title: { $regex: query, $options: 'i' } // Case-insensitive search
        });
        res.json(snippets);
    } catch (err) {
        res.status(500).json(err);
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));