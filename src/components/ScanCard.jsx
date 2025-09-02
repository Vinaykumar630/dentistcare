import React from "react";
import jsPDF from "jspdf";

const ScanCard = ({ scan }) => {
  const downloadReport = async () => {
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text(`Patient Name: ${scan.patientName}`, 10, 10);
    doc.text(`Patient ID: ${scan.patientId}`, 10, 20);
    doc.text(`Scan Type: ${scan.scanType}`, 10, 30);
    doc.text(`Region: ${scan.region}`, 10, 40);
    doc.text(`Date: ${new Date(scan.date).toLocaleDateString()}`, 10, 50);

    const imgData = await new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        canvas.getContext("2d").drawImage(img, 0, 0);
        resolve(canvas.toDataURL("image/jpeg"));
      };
      img.src = scan.imageUrl;
    });

    doc.addImage(imgData, "JPEG", 10, 60, 180, 120);
    doc.save(`Scan_Report_${scan.patientName}.pdf`);
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", margin: "1rem", width: "260px" }}>
      <img src={scan.imageUrl} alt="scan" width="220" height="150" />
      <p><strong>{scan.patientName}</strong> (ID: {scan.patientId})</p>
      <p>{scan.scanType} - {scan.region}</p>
      <p>{new Date(scan.date).toLocaleDateString()}</p>
      <a href={scan.imageUrl} target="_blank" rel="noreferrer">View Full Image</a>
      <br />
      <button onClick={downloadReport}>Download Report</button>
    </div>
  );
};

export default ScanCard;
