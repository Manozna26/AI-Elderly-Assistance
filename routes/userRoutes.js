import express from "express";
import User from "../models/User.js";
import mongoose from "mongoose"

const router = express.Router();

// Save User Data to MongoDB
router.post("/addUser", async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).json({ message: "User data saved successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

//store patient data
router.post("/save-profile", async (req, res) => {
  try {
    const {
      userName,
      userPhone,
      userEmail,
      userBloodGroup,
      userAge,
      userAddress,
      guardianName,
      guardianPhone,
      guardianEmail,
      guardianBloodGroup,
      guardianAddress,
      sugarLevel,
      bpLevel,
      heartRate,
      chronicIssues,
      pastSurgeries,
      currentMedications,
    } = req.body;

    // Ensure MongoDB connection is established
    if (!mongoose.connection.readyState) {
      return res.status(500).json({ error: "Database not connected" });
    }

    // Create and save the user
    const data = await User.create({
      userName,
      userPhone,
      userEmail,
      userBloodGroup,
      userAge,
      userAddress,
      guardianName,
      guardianPhone,
      guardianEmail,
      guardianBloodGroup,
      guardianAddress,
      sugarLevel,
      bpLevel,
      heartRate,
      chronicIssues,
      pastSurgeries,
      currentMedications,
    });

    return res.status(201).json({ success: true, message: "Profile saved", data });
  } catch (error) {
    console.error("Error from save-profile API:", error);
    return res.status(500).json({ success: false, error: "Internal server error" });
  }
});


// Get All Users
router.get("/getUsers", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
