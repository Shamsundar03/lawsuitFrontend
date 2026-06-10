import { useEffect, useState } from "react";

export default function Dashboard() {

  const [stats, setStats] = useState({
    totalCases: 0,
    activeCases: 0,
    inactiveCases: 0,
    contactRequests: 0,
  });

  useEffect(() => {
    fetch("http://localhost:8081/api/dashboard")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="grid grid-cols-4 gap-6">

      <div className="border rounded-lg p-6">
        <h3>Total Cases</h3>
        <h1>{stats.totalCases}</h1>
      </div>

      <div className="border rounded-lg p-6">
        <h3>Active Cases</h3>
        <h1>{stats.activeCases}</h1>
      </div>

      <div className="border rounded-lg p-6">
        <h3>Inactive Cases</h3>
        <h1>{stats.inactiveCases}</h1>
      </div>

      <div className="border rounded-lg p-6">
        <h3>Contact Requests</h3>
        <h1>{stats.contactRequests}</h1>
      </div>

    </div>
  );
}