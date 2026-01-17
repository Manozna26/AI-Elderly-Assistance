import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  userName: String,
  userPhone: String,
  userEmail: String,
  userBloodGroup: String,
  userAge: Number,
  userAddress: String,
  guardianName: String,
  guardianPhone: String,
  guardianEmail: String,
  guardianBloodGroup: String,
  guardianAddress: String,
  sugarLevel: String,
  bpLevel: String,
  heartRate: String,
  chronicIssues: String,
  pastSurgeries: String,
  currentMedications: String,
});

const User = mongoose.model("User", UserSchema);
export default User;
