import express from "express";
import Candidate from "../models/Candidate.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ➕ Add candidate (Admin only)
router.post("/", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admins can add candidates" });
    }

    const { name, party, imageUrl } = req.body;
    const candidate = new Candidate({ name, party, imageUrl });
    await candidate.save();
    res.status(201).json(candidate);
  } catch (err) {
    res.status(500).json({ message: "Error adding candidate", error: err.message });
  }
});

// 📜 Get all candidates (anyone can view results)
router.get("/", async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (err) {
    res.status(500).json({ message: "Error fetching candidates" });
  }
});

// ❌ Delete candidate (Admin only)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admins can delete candidates" });
    }

    await Candidate.findByIdAndDelete(req.params.id);
    res.json({ message: "Candidate removed" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting candidate" });
  }
});

// 🗳️ Vote (User only)
router.post("/vote/:id", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "user") {
      return res.status(403).json({ message: "Only users can vote" });
    }

    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    // ✅ Check if this user already voted for any candidate
    const alreadyVoted = await Candidate.findOne({ voters: req.user.id });
    if (alreadyVoted) {
      return res.status(400).json({ message: "User already voted" });
    }

    // ✅ Increment votes and record the voter
    candidate.votes = (candidate.votes || 0) + 1;
    candidate.voters.push(req.user.id);

    const updatedCandidate = await candidate.save();

    console.log("✅ Vote recorded:", req.user.id, "->", candidate.name);

    res.json(updatedCandidate);
  } catch (err) {
    console.error("❌ Error updating vote:", err);
    res.status(500).json({ message: "Error updating vote", error: err.message });
  }
});

export default router;
