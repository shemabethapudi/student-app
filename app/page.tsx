"use client";
import { useState } from "react";

type Student = {
  name: string;
  roll: string;
  english: number;
  it: number;
  agile: number;
  ppc: number;
  cyber: number;
  percentage: number;
};

export default function Home() {
  const initialStudents: Student[] = [
    { name: "Rahul", roll: "101", english: 80, it: 75, agile: 78, ppc: 85, cyber: 90, percentage: 81.6 },
    { name: "Anjali", roll: "102", english: 88, it: 92, agile: 84, ppc: 79, cyber: 91, percentage: 86.8 },
    { name: "Kiran", roll: "103", english: 70, it: 65, agile: 72, ppc: 68, cyber: 74, percentage: 69.8 },
    { name: "Meera", roll: "104", english: 95, it: 89, agile: 92, ppc: 94, cyber: 90, percentage: 92 },
    { name: "Arjun", roll: "105", english: 76, it: 82, agile: 79, ppc: 73, cyber: 80, percentage: 78 },
    { name: "Sneha", roll: "106", english: 85, it: 87, agile: 90, ppc: 88, cyber: 86, percentage: 87.2 },
    { name: "Vikram", roll: "107", english: 67, it: 72, agile: 70, ppc: 69, cyber: 71, percentage: 69.8 },
    { name: "Pooja", roll: "108", english: 91, it: 93, agile: 89, ppc: 94, cyber: 92, percentage: 91.8 },
    { name: "Ravi", roll: "109", english: 73, it: 78, agile: 75, ppc: 80, cyber: 77, percentage: 76.6 },
    { name: "Divya", roll: "110", english: 84, it: 86, agile: 88, ppc: 85, cyber: 83, percentage: 85.2 },
    { name: "Manoj", roll: "111", english: 79, it: 81, agile: 74, ppc: 76, cyber: 80, percentage: 78 },
    { name: "Neha", roll: "112", english: 90, it: 92, agile: 94, ppc: 91, cyber: 89, percentage: 91.2 },
    { name: "Amit", roll: "113", english: 68, it: 70, agile: 66, ppc: 72, cyber: 74, percentage: 70 },
    { name: "Lakshmi", roll: "114", english: 88, it: 85, agile: 87, ppc: 90, cyber: 86, percentage: 87.2 },
    { name: "Rohit", roll: "115", english: 74, it: 76, agile: 78, ppc: 80, cyber: 82, percentage: 78 },
    { name: "Swathi", roll: "116", english: 92, it: 94, agile: 96, ppc: 91, cyber: 93, percentage: 93.2 },
    { name: "Karthik", roll: "117", english: 77, it: 79, agile: 75, ppc: 73, cyber: 78, percentage: 76.4 },
    { name: "Harini", roll: "118", english: 86, it: 88, agile: 90, ppc: 84, cyber: 87, percentage: 87 },
    { name: "Teja", roll: "119", english: 69, it: 71, agile: 73, ppc: 70, cyber: 72, percentage: 71 },
    { name: "Sanjay", roll: "120", english: 81, it: 83, agile: 85, ppc: 80, cyber: 82, percentage: 82.2 },
  ];

  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState("");

  const [newStudent, setNewStudent] = useState({
    name: "",
    roll: "",
    english: "",
    it: "",
    agile: "",
    ppc: "",
    cyber: "",
  });

  const addStudent = () => {
    const eng = Number(newStudent.english);
    const it = Number(newStudent.it);
    const agile = Number(newStudent.agile);
    const ppc = Number(newStudent.ppc);
    const cyber = Number(newStudent.cyber);

    const percentage = (eng + it + agile + ppc + cyber) / 5;

    const student: Student = {
      name: newStudent.name,
      roll: newStudent.roll,
      english: eng,
      it,
      agile,
      ppc,
      cyber,
      percentage,
    };

    setStudents([...students, student]);

    setNewStudent({
      name: "",
      roll: "",
      english: "",
      it: "",
      agile: "",
      ppc: "",
      cyber: "",
    });
  };

  const deleteStudent = (roll: string) => {
    setStudents(students.filter((s) => s.roll !== roll));
  };

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.includes(search)
  );

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
        background: "#f4f9ff",
        minHeight: "100vh",
        color: "#000",
      }}
    >
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Student Management System
      </h1>

      <input
        type="text"
        placeholder="Search by Name or Roll"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "30px",
          fontSize: "16px",
          borderRadius: "6px",
          border: "1px solid #1976d2",
          color: "#000",
        }}
      />

      <h2>Add Student</h2>
      <div style={{ marginBottom: "20px" }}>
        {["name", "roll", "english", "it", "agile", "ppc", "cyber"].map(
          (field) => (
            <input
              key={field}
              type="text"
              placeholder={field.toUpperCase()}
              value={(newStudent as any)[field]}
              onChange={(e) =>
                setNewStudent({ ...newStudent, [field]: e.target.value })
              }
              style={{
                padding: "8px",
                margin: "5px",
                fontSize: "15px",
                borderRadius: "5px",
                border: "1px solid #1976d2",
                color: "#000",
              }}
            />
          )
        )}
        <br />
        <button
          onClick={addStudent}
          style={{
            padding: "10px 20px",
            backgroundColor: "#1976d2",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          Add Student
        </button>
      </div>

      <table
        style={{
          borderCollapse: "separate",
          borderSpacing: "10px 8px",   // 👈 Adds space between columns
          background: "#fff",
          fontSize: "16px",
        }}
      >
        <thead style={{ background: "#1976d2", color: "#fff" }}>
          <tr>
            <th>Name</th>
            <th>Roll</th>
            <th>English</th>
            <th>IT</th>
            <th>Agile</th>
            <th>PPC</th>
            <th>Cyber</th>
            <th>Percentage</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((s) => (
            <tr key={s.roll}>
              <td>{s.name}</td>
              <td>{s.roll}</td>
              <td>{s.english}</td>
              <td>{s.it}</td>
              <td>{s.agile}</td>
              <td>{s.ppc}</td>
              <td>{s.cyber}</td>
              <td>{s.percentage.toFixed(2)}%</td>
              <td>
                <button
                  onClick={() => deleteStudent(s.roll)}
                  style={{
                    background: "red",
                    color: "#fff",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
