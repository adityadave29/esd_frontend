import React from "react";

interface CapacityFieldProps {
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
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

const CapacityField: React.FC<CapacityFieldProps> = ({ value, onChange }) => {
  return (
    <div style={fieldStyle}>
      <label style={labelStyle} htmlFor="capacity">
        Capacity
      </label>
      <input
        id="capacity"
        name="capacity"
        value={value}
        onChange={onChange}
        style={inputStyle}
      />
    </div>
  );
};

export default CapacityField;
