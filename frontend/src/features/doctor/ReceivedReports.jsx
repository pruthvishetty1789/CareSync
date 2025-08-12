import React from "react";

const reports = [
  { id: 1, patient: "Patient A", test: "Blood Test", date: "2025-08-05", status: "Pending" },
  { id: 2, patient: "Patient B", test: "X-Ray", date: "2025-08-01", status: "Reviewed" },
];

const ReceivedReports = () => {
  return (
    <div>
      <h2>Received Reports</h2>
      <table className="table table-hover">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Test</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {reports.map(({ id, patient, test, date, status }) => (
            <tr key={id}>
              <td>{patient}</td>
              <td>{test}</td>
              <td>{date}</td>
              <td>
                <span
                  className={`badge ${
                    status === "Pending"
                      ? "bg-warning text-dark"
                      : "bg-success"
                  }`}
                >
                  {status}
                </span>
              </td>
              <td>
                <button className="btn btn-sm btn-primary">Review</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReceivedReports;
