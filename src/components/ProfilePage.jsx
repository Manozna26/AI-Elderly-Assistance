import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Upload } from "lucide-react";
import "../styles/ProfilePage.css";  

const ProfilePage = () => {
  const { register, handleSubmit, reset } = useForm();
  const [userImage, setUserImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Handle image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle form submission
  const onSubmit = async (data) => {
    setLoading(true);
    setMessage("");
    console.log(data)

    // Include user image in form data
    const formData = { ...data, userImage };

    try {
      const response = await fetch("http://localhost:5000/api/users/save-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      if (response.ok) {
        setMessage("Profile saved successfully!");
        reset(); // Reset form after successful submission
        setUserImage(null); // Reset user image
      } else {
        setMessage("Error: " + result.error);
      }
    } catch (error) {
      console.error("Error saving profile:", error);
      setMessage("Failed to save profile.");
    }

    setLoading(false);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto", padding: "20px", border: "1px solid #ddd", borderRadius: "10px", background: "#fff" }}>
      <h2 style={{ textAlign: "center" }}>Profile Page</h2>

      {/* User Image Upload */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <label>User Profile Picture</label>
        <div style={{ width: "100px", height: "100px", borderRadius: "50%", overflow: "hidden", margin: "10px auto", border: "1px solid #ccc" }}>
          <img src={userImage || "https://via.placeholder.com/100"} alt="User" style={{ width: "100%", height: "100%" }} />
        </div>
        <input type="file" accept="image/*" onChange={handleImageUpload} id="userProfilePic" hidden />
        <label htmlFor="userProfilePic" style={{ cursor: "pointer", color: "blue", display: "flex", justifyContent: "center", alignItems: "center", gap: "5px" }}>
          <Upload size={16} /> Upload
        </label>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* USER DETAILS */}
        <h3 style={{ marginBottom: "10px", borderBottom: "2px solid #ccc" }}>User Details</h3>
        <label>User Name:</label>
        <input {...register("userName")}  placeholder="Enter Name" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Phone Number:</label>
        <input {...register("userPhone")}  placeholder="Enter Phone Number" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Email:</label>
        <input {...register("userEmail")}  type="email" placeholder="Enter Email" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Blood Group:</label>
        <input {...register("userBloodGroup")}  placeholder="Enter Blood Group" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Age:</label>
        <input {...register("userAge")}  type="number" placeholder="Enter Age" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Address:</label>
        <textarea {...register("userAddress")}  placeholder="Enter Address" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        {/* GUARDIAN DETAILS */}
        <h3 style={{ marginBottom: "10px", borderBottom: "2px solid #ccc" }}>Guardian Details</h3>
        <label>Guardian Name:</label>
        <input {...register("guardianName")}  placeholder="Enter Guardian Name" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Guardian Phone Number:</label>
        <input {...register("guardianPhone")}  placeholder="Enter Phone Number" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Guardian Email:</label>
        <input {...register("guardianEmail")}  type="email" placeholder="Enter Email" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Guardian Address:</label>
        <textarea {...register("guardianAddress")}  placeholder="Enter Address" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        {/* HEALTH DETAILS */}
        <h3 style={{ marginBottom: "10px", borderBottom: "2px solid #ccc" }}>User Health Details</h3>
        <label>Sugar Level:</label>
        <input {...register("sugarLevel")}  placeholder="Enter Sugar Level" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Blood Pressure (BP) Level:</label>
        <input {...register("bpLevel")}  placeholder="Enter BP Level" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Heart Rate:</label>
        <input {...register("heartRate")}  placeholder="Enter Heart Rate" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Chronic Health Issues:</label>
        <textarea {...register("chronicIssues")} placeholder="List any chronic conditions" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        <label>Current Medications:</label>
        <textarea {...register("currentMedications")} placeholder="List current medications" style={{ width: "100%", padding: "8px", marginBottom: "10px" }} />

        {/* Submit Button */}
        <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: loading ? "gray" : "blue", color: "white", border: "none", cursor: loading ? "not-allowed" : "pointer" }}>
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </form>

      {/* Display success/error message */}
      {message && <p style={{ textAlign: "center", color: message.includes("success") ? "green" : "red", marginTop: "10px" }}>{message}</p>}
    </div>
  );
};

export default ProfilePage;
