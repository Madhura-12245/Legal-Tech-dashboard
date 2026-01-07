import React from "react";

function DocumentTable({ documents }) {
  if (!documents || documents.length === 0) {
    return (
      <p style={{ color: "#6b7280", fontSize: "13px" }}>
        No documents yet. Use &quot;Quick Add Document&quot; to create one.
      </p>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table
        cellPadding="8"
        style={{
          borderCollapse: "separate",
          borderSpacing: 0,
          width: "100%",
          fontSize: "13px",
        }}
      >
        <thead>
          <tr>
            <th style={{ ...thTdBase, textAlign: "left" }}>Document</th>
            <th style={{ ...thTdBase, textAlign: "left" }}>Case ID</th>
            <th style={{ ...thTdBase, textAlign: "left" }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {documents.map((doc, index) => (
            <tr key={doc._id || index}>
              <td style={tdStyle}>
                {doc.documentName || doc.title || "Untitled document"}
              </td>
              <td style={tdStyle}>{doc.caseId || "—"}</td>
              <td style={tdStyle}>
                <span
                  style={{
                    padding: "2px 8px",
                    borderRadius: "999px",
                    fontSize: "11px",
                    backgroundColor: "rgba(56,189,248,0.15)",
                    border: "1px solid rgba(56,189,248,0.4)",
                    color: "#e0f2fe",
                  }}
                >
                  {doc.status || "Unknown"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thTdBase = {
  padding: "8px 10px",
  borderBottom: "1px solid rgba(55,65,81,0.9)",
  backgroundColor: "rgba(15,23,42,0.9)",
  color: "#9ca3af",
  fontWeight: 500,
};

const tdStyle = {
  padding: "8px 10px",
  borderBottom: "1px solid rgba(31,41,55,0.9)",
  color: "#e5e7eb",
};

export default DocumentTable;
