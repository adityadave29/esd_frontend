import React from "react";

interface SpecialisationSelectorProps {
  value: string;
  options: string[];
  onChange: (value: string) => void;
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

const SpecialisationSelector: React.FC<SpecialisationSelectorProps> = ({
  value,
  options,
  onChange,
}) => {
  return (
    <div style={fieldStyle}>
      <label style={labelStyle} htmlFor="specialisation">
        Specialisation
      </label>
      <select
        id="specialisation"
        name="specialisation"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={inputStyle}
      >
        <option value="">Select specialisation</option>
        {options.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SpecialisationSelector;
