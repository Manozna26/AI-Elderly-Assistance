import { useState } from "react";

function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    userName: "",
    phone: "",
    email: "",
    bloodGroup: "",
    age: "",
    address: "",
    guardianName: "",
    guardianPhone: "",
    guardianEmail: "",
    guardianBloodGroup: "",
    guardianAddress: "",
    sugarLevel: "",
    bpLevel: "",
    heartRate: "",
    chronicIssues: "",
    pastSurgeries: "",
    medications: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      {step === 1 && (
        <div>
          <h2>User Details</h2>
          <input type="text" name="userName" placeholder="User Name" onChange={handleChange} value={formData.userName} />
          <input type="text" name="phone" placeholder="Phone" onChange={handleChange} value={formData.phone} />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} value={formData.email} />
          <input type="text" name="bloodGroup" placeholder="Blood Group" onChange={handleChange} value={formData.bloodGroup} />
          <input type="number" name="age" placeholder="Age" onChange={handleChange} value={formData.age} />
          <input type="text" name="address" placeholder="Address" onChange={handleChange} value={formData.address} />
          <button onClick={nextStep}>Next</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2>Guardian Details</h2>
          <input type="text" name="guardianName" placeholder="Guardian Name" onChange={handleChange} value={formData.guardianName} />
          <input type="text" name="guardianPhone" placeholder="Guardian Phone" onChange={handleChange} value={formData.guardianPhone} />
          <input type="email" name="guardianEmail" placeholder="Guardian Email" onChange={handleChange} value={formData.guardianEmail} />
          <input type="text" name="guardianBloodGroup" placeholder="Blood Group" onChange={handleChange} value={formData.guardianBloodGroup} />
          <input type="text" name="guardianAddress" placeholder="Address" onChange={handleChange} value={formData.guardianAddress} />
          <button onClick={prevStep}>Back</button>
          <button onClick={nextStep}>Next</button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2>User Health Details</h2>
          <input type="text" name="sugarLevel" placeholder="Sugar Level" onChange={handleChange} value={formData.sugarLevel} />
          <input type="text" name="bpLevel" placeholder="BP Level" onChange={handleChange} value={formData.bpLevel} />
          <input type="text" name="heartRate" placeholder="Heart Rate" onChange={handleChange} value={formData.heartRate} />
          <input type="text" name="chronicIssues" placeholder="Chronic Health Issues" onChange={handleChange} value={formData.chronicIssues} />
          <input type="text" name="pastSurgeries" placeholder="Past Surgeries" onChange={handleChange} value={formData.pastSurgeries} />
          <input type="text" name="medications" placeholder="Current Medications" onChange={handleChange} value={formData.medications} />
          <button onClick={prevStep}>Back</button>
          <button onClick={() => alert("Form Submitted!")}>Submit</button>
        </div>
      )}
    </div>
  );
}

export default MultiStepForm;
