import React, { useEffect, useState } from "react";
import ScanCard from "../components/ScanCard";

const DentistDashboard = () => {
  const [scans, setScans] = useState([]);

  useEffect(() => {
    // Mock scan data
    const mockScans = [
      { id: 1, patientName: "John Doe", patientId: "P001", scanType: "X-ray", region: "Teeth", date: new Date(), imageUrl: "https://via.placeholder.com/200x150" },
      { id: 2, patientName: "Jane Smith", patientId: "P002", scanType: "CT", region: "Jaw", date: new Date(), imageUrl: "https://via.placeholder.com/200x150" },
    ];
    setScans(mockScans);
  }, []);

  return (
    <div style={{ display: "flex", flexWrap: "wrap" }}>
      {scans.map(scan => <ScanCard key={scan.id} scan={scan} />)}
    </div>
  );
};

export default DentistDashboard;
