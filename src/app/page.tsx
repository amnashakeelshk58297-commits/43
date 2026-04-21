"use client";

import { useState } from "react";

export default function Home() {
  const [birthYear, setBirthYear] = useState("");
  const [age, setAge] = useState<number | null>(null);

  const calculateAge = () => {
    const currentYear = new Date().getFullYear();
    const result = currentYear - Number(birthYear);
    setAge(result);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>📅 Age Calculator</h1>

      <input
        placeholder="Enter your birth year"
        value={birthYear}
        onChange={(e) => setBirthYear(e.target.value)}
        style={{ padding: "10px", marginTop: "20px" }}
      />

      <br />

      <button
        onClick={calculateAge}
        style={{ padding: "10px", marginTop: "20px" }}
      >
        Calculate Age
      </button>

      {age !== null && (
        <h2 style={{ marginTop: "20px" }}>
          Your Age: {age}
        </h2>
      )}
    </div>
  );
}