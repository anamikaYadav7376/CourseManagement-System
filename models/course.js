const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    courseName: String,
    trainerName: String,
    duration: String,
    fees: Number,
    mode: {
        type: String,
        enum: ["Online", "Offline"]
    }
});

module.exports = mongoose.model("Course", courseSchema);