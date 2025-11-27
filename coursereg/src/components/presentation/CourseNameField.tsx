import React from "react";
import "../../styles/formFields.css";

interface CourseNameFieldProps {
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

const CourseNameField: React.FC<CourseNameFieldProps> = ({ value, onChange }) => {
  return (
    <div className="form-field">
      <label className="form-label" htmlFor="courseName">
        Course Name
      </label>
      <input
        id="courseName"
        name="courseName"
        value={value}
        onChange={onChange}
        className="form-input"
      />
    </div>
  );
};

export default CourseNameField;
