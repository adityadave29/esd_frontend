import React from "react";

interface NavbarProps {
  title: string;
  onAddCourse?: () => void;
  rightButtonLabel?: string;
  onRightButtonClick?: () => void;
  showSearch?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onLogout?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  title,
  onAddCourse,
  rightButtonLabel,
  onRightButtonClick,
  showSearch,
  searchValue,
  onSearchChange,
  onLogout,
}) => {
  const label = rightButtonLabel ?? "Add Course";
  const handleClick = onRightButtonClick ?? onAddCourse;

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.75rem 1.5rem",
        borderBottom: "1px solid #e0e0e0",
        backgroundColor: "#ffffff",
      }}
    >
      <h2
        style={{
          margin: 0,
          fontSize: "1.25rem",
          fontWeight: 600,
          color: "#222222",
        }}
      >
        {title}
      </h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        {showSearch !== false && (
          <input
            type="text"
            placeholder="Search courses"
            value={searchValue ?? ""}
            onChange={(e) => onSearchChange?.(e.target.value)}
            style={{
              padding: "0.4rem 0.6rem",
              borderRadius: "4px",
              border: "1px solid #cccccc",
              backgroundColor: "#f9f9f9",
              color: "#333333",
              fontSize: "0.9rem",
              minWidth: "260px",
            }}
          />
        )}
        <button
          style={{
            padding: "0.45rem 0.9rem",
            borderRadius: "4px",
            border: "1px solid #333333",
            backgroundColor: "#333333",
            color: "#ffffff",
            fontSize: "0.9rem",
            cursor: "pointer",
          }}
          onClick={handleClick}
        >
          {label}
        </button>
        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            style={{
              padding: "0.4rem 0.8rem",
              borderRadius: "4px",
              border: "1px solid #cc0000",
              backgroundColor: "#ff3333",
              color: "#ffffff",
              fontSize: "0.85rem",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
