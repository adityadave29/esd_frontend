import React from "react";

interface CreditsSelectFieldProps {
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

const CreditsSelectField: React.FC<CreditsSelectFieldProps> = ({ value, onChange }) => {
  return (
    <div style={fieldStyle}>
      <label style={labelStyle} htmlFor="credits">
        Credits
      </label>
      <select
        id="credits"
        name="credits"
        value={value}
        onChange={onChange}
        style={inputStyle}
      >
        <option value="">Select credits</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="8">8</option>
        <option value="10">10</option>
        <option value="20">20</option>
      </select>
    </div>
  );
};

export default CreditsSelectField;
