import React from "react";

interface FacultySelectFieldProps {
  value: string;
  options: string[];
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

const FacultySelectField: React.FC<FacultySelectFieldProps> = ({
  value,
  options,
  onChange,
}) => {
  return (
    <div style={fieldStyle}>
      <label style={labelStyle} htmlFor="faculty">
        Faculty
      </label>
      <select
        id="faculty"
        name="faculty"
        value={value}
        onChange={onChange}
        style={inputStyle}
      >
        <option value="">Select faculty</option>
        {options.map((f) => (
          <option key={f} value={f}>
            {f}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FacultySelectField;
