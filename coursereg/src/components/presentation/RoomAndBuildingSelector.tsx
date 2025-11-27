import React, { useState } from "react";
import { getCourseSchedule } from "../../controllers/courseScheduleController";
import type { CourseSchedule } from "../../controllers/courseScheduleController";

interface RoomAndBuildingSelectorProps {
  roomNumber: string;
  building: string;
  lectureTiming: string;
  onChangeRoomBuilding: (room: string, building: string) => void;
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

const RoomAndBuildingSelector: React.FC<RoomAndBuildingSelectorProps> = ({
  roomNumber,
  building,
  lectureTiming,
  onChangeRoomBuilding,
}) => {
  const [roomConflicts, setRoomConflicts] = useState<string[]>([]);

  const handleChange = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ): Promise<void> => {
    const value = e.target.value;

    if (!value) {
      onChangeRoomBuilding("", "");
      setRoomConflicts([]);
      return;
    }

    if (!lectureTiming || lectureTiming.trim().length === 0) {
      alert("Please select lecture timing before choosing a room.");
      return;
    }

    const [room, selectedBuilding] = value.split(" - ");

    const slotMap: Record<string, { day: string; time: string }> = {
      "Monday 8-9:30 AM": { day: "Monday", time: "08:00:00" },
      "Monday 9:45-11:15 AM": { day: "Monday", time: "09:45:00" },
      "Monday 11:30 AM-1:00 PM": { day: "Monday", time: "11:30:00" },
      "Monday 2:00-3:30 PM": { day: "Monday", time: "14:00:00" },
      "Monday 3:45-5:15 PM": { day: "Monday", time: "15:45:00" },
      "Tuesday 8-9:30 AM": { day: "Tuesday", time: "08:00:00" },
      "Tuesday 9:45-11:15 AM": { day: "Tuesday", time: "09:45:00" },
      "Tuesday 11:30 AM-1:00 PM": { day: "Tuesday", time: "11:30:00" },
      "Tuesday 2:00-3:30 PM": { day: "Tuesday", time: "14:00:00" },
      "Tuesday 3:45-5:15 PM": { day: "Tuesday", time: "15:45:00" },
      "Wednesday 8-9:30 AM": { day: "Wednesday", time: "08:00:00" },
      "Wednesday 9:45-11:15 AM": { day: "Wednesday", time: "09:45:00" },
      "Wednesday 11:30 AM-1:00 PM": { day: "Wednesday", time: "11:30:00" },
      "Wednesday 2:00-3:30 PM": { day: "Wednesday", time: "14:00:00" },
      "Wednesday 3:45-5:15 PM": { day: "Wednesday", time: "15:45:00" },
      "Thursday 8-9:30 AM": { day: "Thursday", time: "08:00:00" },
      "Thursday 9:45-11:15 AM": { day: "Thursday", time: "09:45:00" },
      "Thursday 11:30 AM-1:00 PM": { day: "Thursday", time: "11:30:00" },
      "Thursday 2:00-3:30 PM": { day: "Thursday", time: "14:00:00" },
      "Thursday 3:45-5:15 PM": { day: "Thursday", time: "15:45:00" },
      "Friday 8-9:30 AM": { day: "Friday", time: "08:00:00" },
      "Friday 9:45-11:15 AM": { day: "Friday", time: "09:45:00" },
      "Friday 11:30 AM-1:00 PM": { day: "Friday", time: "11:30:00" },
      "Friday 2:00-3:30 PM": { day: "Friday", time: "14:00:00" },
      "Friday 3:45-5:15 PM": { day: "Friday", time: "15:45:00" },
      "Saturday 8-9:30 AM": { day: "Saturday", time: "08:00:00" },
      "Saturday 9:45-11:15 AM": { day: "Saturday", time: "09:45:00" },
      "Saturday 11:30 AM-1:00 PM": { day: "Saturday", time: "11:30:00" },
      "Saturday 2:00-3:30 PM": { day: "Saturday", time: "14:00:00" },
      "Saturday 3:45-5:15 PM": { day: "Saturday", time: "15:45:00" },
    };

    const selectedSlots = lectureTiming.split(",");

    let schedule: CourseSchedule[] = [];
    try {
      schedule = await getCourseSchedule();
    } catch (err) {
      console.error("Error fetching course schedule", err);
      // Backend is failing; skip conflict check but still allow selection
      setRoomConflicts([]);
      onChangeRoomBuilding(room, selectedBuilding);
      return;
    }

    const conflicts: string[] = [];

    selectedSlots.forEach((slotRaw) => {
      const slot = slotRaw.trim();
      const mapping = slotMap[slot];
      if (!mapping) return;
      const hasConflict = schedule.some(
        (s) =>
          s.building === selectedBuilding &&
          s.room === room &&
          s.day === mapping.day &&
          s.time === mapping.time
      );
      if (hasConflict) {
        conflicts.push(`${slot} in ${room} - ${selectedBuilding}`);
      }
    });

    if (conflicts.length > 0) {
      setRoomConflicts(conflicts);
      return;
    } else {
      setRoomConflicts([]);
    }

    onChangeRoomBuilding(room, selectedBuilding);
  };

  return (
    <>
      <div style={fieldStyle}>
        <label style={labelStyle} htmlFor="roomBuilding">
          Room & Building
        </label>
        <select
          id="roomBuilding"
          name="roomBuilding"
          value={
            roomNumber && building ? `${roomNumber} - ${building}` : ""
          }
          onChange={handleChange}
          style={inputStyle}
        >
          <option value="">Select room & building</option>
          <option value="103 - Ramanujan">103- Ramanujan</option>
          <option value="203 - Ramanujan">203- Ramanujan</option>
          <option value="106 - Aaryabhat">106- Aaryabhat</option>
          <option value="300 - Panini">300- Panini</option>
        </select>
      </div>

      {roomConflicts.length > 0 && (
        <div
          style={{
            marginBottom: "0.75rem",
            color: "red",
            fontSize: "0.85rem",
          }}
        >
          <div>Room already occupied for:</div>
          <ul style={{ margin: "0.25rem 0 0 1rem", padding: 0 }}>
            {roomConflicts.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default RoomAndBuildingSelector;
