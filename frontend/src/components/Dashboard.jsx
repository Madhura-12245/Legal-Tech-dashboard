// import React, { useState, useEffect } from "react";
// import DocumentTable from "./DocumentTable";
// import StatusPieChart from "./StatusPieChart";
// import CaseBarChart from "./CaseBarChart";

// function Dashboard() {
//   const [documents, setDocuments] = useState([]);
//   const [cases, setCases] = useState([]);

//   useEffect(() => {
//     // Fetch documents
//     fetch("http://localhost:5000/api/documents")
//       .then((res) => res.json())
//       .then((data) => setDocuments(data))
//       .catch((err) => console.error("Failed to fetch documents:", err));

//     // Fetch cases
//     fetch("http://localhost:5000/api/cases")
//       .then((res) => res.json())
//       .then((data) => setCases(data))
//       .catch((err) => console.error("Failed to fetch cases:", err));
//   }, []);

//   return (
//     <div>
//       <h1>Dashboard</h1>
//       <StatusPieChart documents={documents} />
//       <CaseBarChart cases={cases} />
//       <DocumentTable documents={documents} />
//     </div>
//   );
// }

// export default Dashboard;

// import React from "react";

// function Dashboard() {
//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Dashboard is Rendering ✅</h1>
//     </div>
//   );
// }

// export default Dashboard;

import React, { useEffect, useState } from "react";
import DocumentTable from "./DocumentTable";

function Dashboard() {
  const [documents, setDocuments] = useState([]);
  const [cases, setCases] = useState([]);
  const [newCase, setNewCase] = useState({
    caseId: "",
    clientName: "",
    caseType: "",
    status: "Open",
  });
  const [newDocument, setNewDocument] = useState({
    documentName: "",
    caseId: "",
    status: "Draft",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [docsRes, casesRes] = await Promise.all([
        fetch("http://localhost:5000/api/documents"),
        fetch("http://localhost:5000/api/cases"),
      ]);

      const docsData = await docsRes.json();
      const casesData = await casesRes.json();

      setDocuments(docsData || []);
      setCases(casesData || []);
    } catch (err) {
      setError("Failed to load data from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCaseSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      await fetch("http://localhost:5000/api/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCase),
      });

      setNewCase({ caseId: "", clientName: "", caseType: "", status: "Open" });
      fetchData();
    } catch (err) {
      setError("Failed to create case.");
    } finally {
      setLoading(false);
    }
  };

  const handleDocumentSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      await fetch("http://localhost:5000/api/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newDocument),
      });

      setNewDocument({ documentName: "", caseId: "", status: "Draft" });
      fetchData();
    } catch (err) {
      setError("Failed to create document.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px", maxWidth: "1200px", margin: "0 auto" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "24px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "28px", marginBottom: "4px" }}>
            Legal Tech Dashboard
          </h1>
          <p style={{ color: "#9ca3af" }}>
            Monitor your cases and documents in a clean dark interface.
          </p>
        </div>
        <span
          style={{
            padding: "6px 12px",
            borderRadius: "999px",
            background:
              "linear-gradient(90deg, rgba(56,189,248,0.2), rgba(167,139,250,0.2))",
            border: "1px solid rgba(148,163,184,0.4)",
            fontSize: "12px",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Live · MongoDB
        </span>
      </header>

      {error && (
        <div
          style={{
            marginBottom: "16px",
            padding: "10px 14px",
            borderRadius: "8px",
            backgroundColor: "rgba(248, 113, 113, 0.1)",
            border: "1px solid rgba(248, 113, 113, 0.4)",
            color: "#fecaca",
            fontSize: "14px",
          }}
        >
          {error}
        </div>
      )}

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <div
          style={{
            padding: "16px 18px",
            borderRadius: "16px",
            background:
              "linear-gradient(145deg, rgba(15,23,42,0.9), rgba(30,64,175,0.5))",
            border: "1px solid rgba(148,163,184,0.5)",
            boxShadow: "0 18px 40px rgba(15,23,42,0.7)",
          }}
        >
          <p style={{ fontSize: "12px", color: "#9ca3af", marginBottom: "8px" }}>
            Total Documents
          </p>
          <p style={{ fontSize: "32px", fontWeight: 600 }}>{documents.length}</p>
          <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "6px" }}>
            All documents currently stored in MongoDB.
          </p>
        </div>

        <div
          style={{
            padding: "16px 18px",
            borderRadius: "16px",
            background:
              "linear-gradient(145deg, rgba(15,23,42,0.9), rgba(126,34,206,0.5))",
            border: "1px solid rgba(148,163,184,0.5)",
            boxShadow: "0 18px 40px rgba(15,23,42,0.7)",
          }}
        >
          <p style={{ fontSize: "12px", color: "#9ca3af", marginBottom: "8px" }}>
            Total Cases
          </p>
          <p style={{ fontSize: "32px", fontWeight: 600 }}>{cases.length}</p>
          <p style={{ fontSize: "12px", color: "#6b7280", marginTop: "6px" }}>
            Active and archived cases in your system.
          </p>
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)",
          gap: "20px",
        }}
      >
        <div
          style={{
            padding: "18px",
            borderRadius: "18px",
            backgroundColor: "rgba(15,23,42,0.9)",
            border: "1px solid rgba(55,65,81,0.9)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "12px",
            }}
          >
            <h2 style={{ fontSize: "16px" }}>Recent Documents</h2>
            <span style={{ fontSize: "11px", color: "#6b7280" }}>
              Showing {Math.min(documents.length, 10)} of {documents.length}
            </span>
          </div>
          <DocumentTable documents={documents.slice(0, 10)} />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              padding: "16px 18px",
              borderRadius: "18px",
              backgroundColor: "rgba(15,23,42,0.9)",
              border: "1px solid rgba(55,65,81,0.9)",
            }}
          >
            <h2 style={{ fontSize: "15px", marginBottom: "10px" }}>
              Quick Add Case
            </h2>
            <form onSubmit={handleCaseSubmit} style={{ display: "grid", gap: "8px" }}>
              <input
                required
                placeholder="Case ID"
                value={newCase.caseId}
                onChange={(e) =>
                  setNewCase((c) => ({ ...c, caseId: e.target.value }))
                }
                style={inputStyle}
              />
              <input
                required
                placeholder="Client Name"
                value={newCase.clientName}
                onChange={(e) =>
                  setNewCase((c) => ({ ...c, clientName: e.target.value }))
                }
                style={inputStyle}
              />
              <input
                placeholder="Case Type"
                value={newCase.caseType}
                onChange={(e) =>
                  setNewCase((c) => ({ ...c, caseType: e.target.value }))
                }
                style={inputStyle}
              />
              <select
                value={newCase.status}
                onChange={(e) =>
                  setNewCase((c) => ({ ...c, status: e.target.value }))
                }
                style={{ ...inputStyle, backgroundColor: "#020617" }}
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Closed">Closed</option>
              </select>
              <button type="submit" style={buttonStyle} disabled={loading}>
                {loading ? "Saving..." : "Save Case"}
              </button>
            </form>
          </div>

          <div
            style={{
              padding: "16px 18px",
              borderRadius: "18px",
              backgroundColor: "rgba(15,23,42,0.9)",
              border: "1px solid rgba(55,65,81,0.9)",
            }}
          >
            <h2 style={{ fontSize: "15px", marginBottom: "10px" }}>
              Quick Add Document
            </h2>
            <form
              onSubmit={handleDocumentSubmit}
              style={{ display: "grid", gap: "8px" }}
            >
              <input
                required
                placeholder="Document Name"
                value={newDocument.documentName}
                onChange={(e) =>
                  setNewDocument((d) => ({ ...d, documentName: e.target.value }))
                }
                style={inputStyle}
              />
              <input
                required
                placeholder="Linked Case ID"
                value={newDocument.caseId}
                onChange={(e) =>
                  setNewDocument((d) => ({ ...d, caseId: e.target.value }))
                }
                style={inputStyle}
              />
              <select
                value={newDocument.status}
                onChange={(e) =>
                  setNewDocument((d) => ({ ...d, status: e.target.value }))
                }
                style={{ ...inputStyle, backgroundColor: "#020617" }}
              >
                <option value="Draft">Draft</option>
                <option value="Reviewed">Reviewed</option>
                <option value="Filed">Filed</option>
              </select>
              <button type="submit" style={buttonStyle} disabled={loading}>
                {loading ? "Saving..." : "Save Document"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

const inputStyle = {
  padding: "8px 10px",
  borderRadius: "8px",
  border: "1px solid rgba(75,85,99,0.9)",
  backgroundColor: "#020617",
  color: "#e5e7eb",
  fontSize: "13px",
};

const buttonStyle = {
  marginTop: "4px",
  padding: "8px 10px",
  borderRadius: "999px",
  border: "none",
  background:
    "linear-gradient(90deg, rgba(56,189,248,0.8), rgba(129,140,248,0.9))",
  color: "#0b1120",
  fontWeight: 600,
  fontSize: "13px",
  cursor: "pointer",
};

export default Dashboard;
