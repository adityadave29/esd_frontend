import React from "react";

interface CourseCodeFieldProps {
  courseDept: string;
  courseNumber: string;
  onChange: (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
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

const CourseCodeField: React.FC<CourseCodeFieldProps> = ({
  courseDept,
  courseNumber,
  onChange,
}) => {
  const handleNumberChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const digitsOnly = e.target.value.replace(/\D/g, "");
    e.target.value = digitsOnly;
    onChange(e);
  };

  return (
    <div style={fieldStyle}>
      <label style={labelStyle} htmlFor="courseDept">
        Course Code
      </label>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <select
          id="courseDept"
          name="courseDept"
          value={courseDept}
          onChange={onChange}
          style={{ ...inputStyle, flex: 1 }}
        >
          <option value="">Select</option>
          <option value="CSE">CSE</option>
          <option value="AIT">AIT</option>
          <option value="DAS">DAS</option>
        </select>
        <input
          id="courseNumber"
          name="courseNumber"
          value={courseNumber}
          onChange={handleNumberChange}
          style={{ ...inputStyle, width: "80px" }}
          maxLength={3}
          inputMode="numeric"
          pattern="[0-9]{3}"
          placeholder="123"
        />
      </div>
    </div>
  );
};

export default CourseCodeField;
