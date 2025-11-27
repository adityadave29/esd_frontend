import React from "react";

interface TermSelectFieldProps {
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

const TermSelectField: React.FC<TermSelectFieldProps> = ({ value, onChange }) => {
  return (
    <div style={fieldStyle}>
      <label style={labelStyle} htmlFor="term">
        Term
      </label>
      <select
        id="term"
        name="term"
        value={value}
        onChange={onChange}
        style={inputStyle}
      >
        <option value="">Select term</option>
        <option value="summer">Summer</option>
        <option value="winter">Winter</option>
        <option value="monsoon">Monsoon</option>
      </select>
    </div>
  );
};

export default TermSelectField;
