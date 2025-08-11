import React from "react";

const patients = [
  { id: 1, name: "Patient A", age: 29 },
  { id: 2, name: "Patient B", age: 34 },
  { id: 3, name: "Patient C", age: 42 },
];

const PatientList = () => {
  return (
    <div>
      <h2>Patient List</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            {/* Add more columns if needed */}
          </tr>
        </thead>
        <tbody>
          {patients.map(({ id, name, age }) => (
            <tr key={id}>
              <td>{name}</td>
              <td>{age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientList;
