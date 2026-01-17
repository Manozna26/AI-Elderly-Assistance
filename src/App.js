import React from "react";
import ProfilePage from "./components/ProfilePage";  // Correct import path

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", backgroundColor: "#f4f4f4" }}>
      <ProfilePage />
    </div>
  );
}

export default App;
