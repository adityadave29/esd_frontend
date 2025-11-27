import React from "react";

interface YearSelectFieldProps {
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => void;
}

const fieldStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  marginBottom: "0.75rem",
};

const labelStyle: React.CSSProperties = {
  marginBottom: "0.25rem",
  fontSize: "0.9rem",
  color: "#333333",
};

const inputStyle: React.CSSProperties = {
  padding: "0.4rem 0.6rem",
  borderRadius: "4px",
  border: "1px solid #cccccc",
  backgroundColor: "#ffffff",
  color: "#333333",
  fontSize: "0.9rem",
  fontFamily: "inherit",
};

const YearSelectField: React.FC<YearSelectFieldProps> = ({ value, onChange }) => {
  return (
    <div style={fieldStyle}>
      <label style={labelStyle} htmlFor="year">
        Year
      </label>
      <select
        id="year"
        name="year"
        value={value}
        onChange={onChange}
        style={inputStyle}
      >
        <option value="">Select year</option>
        {Array.from({ length: 2090 - 2025 + 1 }, (_, i) => 2025 + i).map((y) => (
          <option key={y} value={String(y)}>
            {y}
          </option>
        ))}
      </select>
    </div>
  );
};

export default YearSelectField;
