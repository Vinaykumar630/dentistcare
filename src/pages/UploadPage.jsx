import React, { useState } from "react";

const UploadPage = () => {
  const [form, setForm] = useState({
    patientName: "",
    patientId: "",
    scanType: "X-ray",
    region: "Teeth",
    scanImage: null,
  });

  const [uploads, setUploads] = useState([]);

  const handleChange = (e) => {
    if (e.target.name === "scanImage") setForm({ ...form, scanImage: e.target.files[0] });
    else setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpload = (e) => {
    e.preventDefault();
    if (!form.scanImage) return alert("Select a file!");

    const newScan = {
      ...form,
      date: new Date(),
      imageUrl: URL.createObjectURL(form.scanImage),
      id: Date.now(),
    };

    setUploads([...uploads, newScan]);
    alert("Scan uploaded (mock)!");
    setForm({ patientName: "", patientId: "", scanType: "X-ray", region: "Teeth", scanImage: null });
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Technician – Upload Scan</h2>
      <form onSubmit={handleUpload}>
        <input type="text" name="patientName" placeholder="Patient Name" value={form.patientName} onChange={handleChange} required /><br/>
        <input type="text" name="patientId" placeholder="Patient ID" value={form.patientId} onChange={handleChange} required /><br/>
        <select name="scanType" value={form.scanType} onChange={handleChange}>
          <option value="X-ray">X-ray</option>
          <option value="CT">CT</option>
          <option value="MRI">MRI</option>
        </select><br/>
        <select name="region" value={form.region} onChange={handleChange}>
          <option value="Teeth">Teeth</option>
          <option value="Jaw">Jaw</option>
          <option value="Full Mouth">Full Mouth</option>
        </select><br/>
        <input type="file" name="scanImage" accept="image/*" onChange={handleChange} required /><br/>
        <button type="submit">Upload Scan</button>
      </form>

      <h3>Uploaded Scans (Mock)</h3>
      <ul>
        {uploads.map(scan => (
          <li key={scan.id}>{scan.patientName} - {scan.scanType} ({scan.region})</li>
        ))}
      </ul>
    </div>
  );
};

export default UploadPage;
