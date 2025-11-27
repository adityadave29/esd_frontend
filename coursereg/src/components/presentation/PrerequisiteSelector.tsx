import React from "react";

interface PrerequisiteSelectorProps {
  value: string;
  options: string[];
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

const PrerequisiteSelector: React.FC<PrerequisiteSelectorProps> = ({
  value,
  options,
  isOpen,
  onToggleOpen,
  onChangeValue,
}) => {
  return (
    <div style={fieldStyle}>
      <label style={labelStyle} htmlFor="prerequisite">
        Prerequisite
      </label>

      {/* Custom dropdown header showing selected courses */}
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
            : "Select prerequisite(s)"}
        </span>
        <span style={{ fontSize: "0.75rem", color: "#666666" }}>
          {isOpen ? "▲" : "▼"}
        </span>
      </div>

      {/* Dropdown panel with checkbox-like options (multi-select) */}
      {isOpen && (
        <div
          style={{
            border: "1px solid #cccccc",
            borderRadius: "4px",
            padding: "0.4rem 0.6rem",
            marginTop: "0.25rem",
            maxHeight: "140px",
            overflowY: "auto",
            backgroundColor: "#ffffff",
          }}
        >
          {options.map((opt) => {
            const selected = value ? value.split(",") : [];
            const checked = selected.includes(opt);

            return (
              <label
                key={opt}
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
                      next = current.filter((v) => v !== opt);
                    } else {
                      next = [...current, opt];
                    }
                    onChangeValue(next.join(","));
                  }}
                  style={{ margin: 0 }}
                />
                <span>{opt}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PrerequisiteSelector;
