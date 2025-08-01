import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((result) => setData(result));
  }, []);

  return (
    <div className="dashboard">
      <h2>Welcome, {data.name}</h2>
      <p><strong>Referral Code:</strong> {data.referralCode}</p>
      <p><strong>Total Donations:</strong> ₹{data.donations}</p>
      <div className="rewards">
        <h3>Rewards & Unlockables</h3>
        <ul>
          <li>🎖 Bronze Badge</li>
          <li>🏆 Silver Badge</li>
          <li>💎 Gold Badge</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
