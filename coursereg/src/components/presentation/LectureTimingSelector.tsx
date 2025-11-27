import React from "react";

interface LectureTimingSelectorProps {
  value: string;
  isOpen: boolean;
  onToggleOpen: () => void;
  onChangeValue: (value: string) => void;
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

const LectureTimingSelector: React.FC<LectureTimingSelectorProps> = ({
  value,
  isOpen,
  onToggleOpen,
  onChangeValue,
}) => {
  const slots = [
    "Monday 8-9:30 AM",
    "Monday 9:45-11:15 AM",
    "Monday 11:30 AM-1 PM",
    "Monday 2:15-3:45 PM",
    "Monday 3:45-5:15 PM",
    "Tuesday 8-9:30 AM",
    "Tuesday 9:45-11:15 AM",
    "Tuesday 11:30 AM-1 PM",
    "Tuesday 2:15-3:45 PM",
    "Tuesday 3:45-5:15 PM",
    "Wednesday 8-9:30 AM",
    "Wednesday 9:45-11:15 AM",
    "Wednesday 11:30 AM-1 PM",
    "Wednesday 2:15-3:45 PM",
    "Wednesday 3:45-5:15 PM",
    "Thursday 8-9:30 AM",
    "Thursday 9:45-11:15 AM",
    "Thursday 11:30 AM-1 PM",
    "Thursday 2:15-3:45 PM",
    "Thursday 3:45-5:15 PM",
    "Friday 8-9:30 AM",
    "Friday 9:45-11:15 AM",
    "Friday 11:30 AM-1 PM",
    "Friday 2:15-3:45 PM",
    "Friday 3:45-5:15 PM",
    "Saturday 8-9:30 AM",
    "Saturday 9:45-11:15 AM",
    "Saturday 11:30 AM-1 PM",
    "Saturday 2:15-3:45 PM",
    "Saturday 3:45-5:15 PM",
  ];

  return (
    <div style={fieldStyle}>
      <label style={labelStyle} htmlFor="lectureTiming">
        Lecture Timing
      </label>

      {/* Header showing selected lecture slots */}
      <div
        onClick={onToggleOpen}
        style={{
          border: "1px solid #cccccc",
          borderRadius: "4px",
          padding: "0.4rem 0.6rem",
          backgroundColor: "#ffffff",
          color: "#333333",
          fontSize: "0.9rem",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span>
          {value && value.trim().length > 0
            ? value.split(",").join(", ")
            : "Select lecture slot(s)"}
        </span>
        <span style={{ fontSize: "0.75rem", color: "#666666" }}>
          {isOpen ? "▲" : "▼"}
        </span>
      </div>

      {/* Panel with checkbox options for lecture slots */}
      {isOpen && (
        <div
          style={{
            border: "1px solid #cccccc",
            borderRadius: "4px",
            padding: "0.4rem 0.6rem",
            marginTop: "0.25rem",
            maxHeight: "160px",
            overflowY: "auto",
            backgroundColor: "#ffffff",
          }}
        >
          {slots.map((slot) => {
            const selected = value ? value.split(",") : [];
            const checked = selected.includes(slot);

            return (
              <label
                key={slot}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontSize: "0.9rem",
                  color: "#333333",
                  marginBottom: "0.25rem",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => {
                    const current = selected;
                    let next: string[];
                    if (checked) {
                      next = current.filter((v) => v !== slot);
                    } else {
                      next = [...current, slot];
                    }
                    onChangeValue(next.join(","));
                  }}
                  style={{ margin: 0 }}
                />
                <span>{slot}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default LectureTimingSelector;
