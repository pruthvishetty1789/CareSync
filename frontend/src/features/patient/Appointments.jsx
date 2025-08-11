import React from "react";

const appointments = [
  { id: 1, doctor: "Dr. Smith", date: "2025-08-15", time: "10:30 AM", status: "Confirmed" },
  { id: 2, doctor: "Dr. Johnson", date: "2025-09-01", time: "02:00 PM", status: "Pending" },
];

const Appointments = () => {
  return (
    <div>
      <h2>Appointments</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map(({ id, doctor, date, time, status }) => (
            <tr key={id}>
              <td>{doctor}</td>
              <td>{date}</td>
              <td>{time}</td>
              <td>{status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Appointments;

