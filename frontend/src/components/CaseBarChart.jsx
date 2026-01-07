import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import axios from "axios";

const CaseBarChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/cases");
        const cases = res.data;

        // Group cases by caseType
        const grouped = cases.reduce((acc, c) => {
          acc[c.caseType] = (acc[c.caseType] || 0) + 1;
          return acc;
        }, {});

        // Convert to array for Recharts
        const chartData = Object.keys(grouped).map((key) => ({
          caseType: key,
          count: grouped[key],
        }));

        setData(chartData);
      } catch (err) {
        console.error("Error fetching cases:", err);
      }
    };

    fetchCases();
  }, []);

  return (
    <div>
      <h3>Number of Cases per Type</h3>
      <BarChart width={600} height={400} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="caseType" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#8884d8" />
      </BarChart>
    </div>
  );
};

export default CaseBarChart;
