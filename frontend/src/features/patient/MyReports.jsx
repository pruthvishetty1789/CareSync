import React from "react";

const reports = [
  { id: 1, title: "Blood Test - 05 Aug 2025", fileUrl: "/reports/bloodtest.pdf" },
  { id: 2, title: "X-Ray - 01 Aug 2025", fileUrl: "/reports/xray.jpg" },
];

const MyReports = () => {
  return (
    <div>
      <h2>My Reports</h2>
      <ul className="list-group">
        {reports.map(({ id, title, fileUrl }) => (
          <li key={id} className="list-group-item d-flex justify-content-between align-items-center">
            {title}
            <a href={fileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary">
              View
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyReports;
