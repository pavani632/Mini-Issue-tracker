
const mongoose = require("mongoose");

// defining the structure of schema
const issueSchema = new mongoose.Schema({

    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Medium"
    },

    status: {
        type: String,
        enum: ["Open", "In Progress", "Done"],
        default: "Open"
    },

    createdAt: {
        type: Date,
        default: Date.now
    }

});


const Issue = mongoose.model("Issue", issueSchema);

module.exports = Issue;
