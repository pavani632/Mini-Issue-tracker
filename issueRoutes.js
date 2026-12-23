
const express = require("express");
const mongoose = require("mongoose");
const Issue = require("../models/Issue");

const router = express.Router();

const validPriorities = ["Low", "Medium", "High"];
const validStatuses = ["Open", "In Progress", "Done"];

//create operation
router.post("/", async (req, res) => {
    try {
        const { title, description, priority, status } = req.body;

        
        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Title is required"
            });
        }

        
        if (priority !== undefined &&
            !validPriorities.includes(priority)) {
            return res.status(400).json({
                message: "Invalid priority"
            });
        }

    
        if (status !== undefined &&
            !validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        const newIssue = new Issue({
            title,
            description,
            priority,
            status
        });

        const savedIssue = await newIssue.save();

        res.status(201).json({
            message: "Issue created successfully",
            issue: savedIssue
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


// get operation
router.get("/", async (req, res) => {
    try {
        const { status, priority } = req.query;

        
        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid status filter"
            });
        }

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                message: "Invalid priority filter"
            });
        }

        const filter = {};

        if (status) filter.status = status;
        if (priority) filter.priority = priority;

        const issues = await Issue.find(filter).sort({
            createdAt: -1
        });

        res.status(200).json(issues);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});


//update operation
router.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid issue ID"
            });
        }

        if (!status || !validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Valid status is required"
            });
        }

        const updatedIssue = await Issue.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );

        if (!updatedIssue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        res.status(200).json({
            message: "Issue updated successfully",
            issue: updatedIssue
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

// Delete operation
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid issue ID"
            });
        }

        const deletedIssue = await Issue.findByIdAndDelete(id);

        if (!deletedIssue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        res.status(200).json({
            message: "Issue deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
});

module.exports = router;
