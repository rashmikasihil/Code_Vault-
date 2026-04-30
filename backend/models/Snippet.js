const mongoose = require('mongoose');

const snippetSchema = new mongoose.Schema({
    title: { type: String, required: true }, // කේතයේ නම (e.g. React Navbar)
    language: { type: String, required: true }, // භාෂාව (e.g. JavaScript, PHP)
    code: { type: String, required: true }, // සැබෑ කේතය
    description: { type: String }, // මේක ගැන පොඩි විස්තරයක්
    tags: [String], // පසුව සෙවීමට පහසු වෙන්න tags (e.g. UI, Auth)
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Snippet', snippetSchema);