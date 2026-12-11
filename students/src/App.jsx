import React from "react";
import StudentCard from "./StudentCard";
import "./App.css";

function App() {
  const student = [
    {
      id: "ES01P",
      name: "Asha.B",
      course: "B.Tech AIDS",
      role: "Student",
      collage: "United Institute of Technology"
    },
    {
      id: "ABS03L",
      name: "Ram.S",
      course: "B.E CSE",
      role: "Student",
      collage: "United Institute of Technology"
    },
    {
      id: "ROL78D",
      name: "Arun.S",
      course: "B.Tech IT",
      role: "Student",
      collage: "United Institute of Technology"
    },
    {
      id: "ESR89P",
      name: "Priya.K",
      course: "B.E EEE",
      role: "Student",
      collage: "United Institute of Technology"
    }
  ];
  return (
    <div className="app">
      <h1>Student Profile Cards</h1>
      <div className="student-list">
        {student.map((student) => (
          <StudentCard
          key={student.id}
          student={student}
          />
        ))}
      </div>
    </div>
  );
}

export default App;