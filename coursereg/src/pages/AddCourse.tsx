import React, { useEffect, useState } from "react";
import Navbar from "../components/presentation/Navbar";
import { getFacultyNames } from "../controllers/facultyController";
import {
  getPrerequisiteCourses,
  createCoursePrerequisites,
} from "../controllers/prerequisiteController";
import {
  getSpecialisations,
  createSpecialisationCourse,
} from "../controllers/specialisationController";
import { createCourse } from "../controllers/courseController";
import { createCourseSchedule } from "../controllers/courseScheduleController";
import CourseCodeField from "../components/presentation/CourseCodeField";
import CourseNameField from "../components/presentation/CourseNameField";
import DescriptionField from "../components/presentation/DescriptionField";
import YearSelectField from "../components/presentation/YearSelectField";
import TermSelectField from "../components/presentation/TermSelectField";
import FacultySelectField from "../components/presentation/FacultySelectField";
import CreditsSelectField from "../components/presentation/CreditsSelectField";
import CapacityField from "../components/presentation/CapacityField";
import PrerequisiteSelector from "../components/presentation/PrerequisiteSelector";
import LectureTimingSelector from "../components/presentation/LectureTimingSelector";
import RoomAndBuildingSelector from "../components/presentation/RoomAndBuildingSelector";
import SpecialisationSelector from "../components/presentation/SpecialisationSelector";
interface AddCourseProps {
  onBack: () => void;
}

interface AddCourseForm {
  courseDept: string;
  courseNumber: string;
  courseName: string;
  description: string;
  year: string;
  term: string;
  faculty: string;
  credits: string;
  capacity: string;
  prerequisite: string;
  lectureTiming: string;
  roomNumber: string;
  building: string;
  specialisation: string;
}

const AddCourse = ({ onBack }: AddCourseProps) => {
  const [form, setForm] = useState<AddCourseForm>({
    courseDept: "",
    courseNumber: "",
    courseName: "",
    description: "",
    year: "",
    term: "",
    faculty: "",
    credits: "",
    capacity: "",
    prerequisite: "",
    lectureTiming: "",
    roomNumber: "",
    building: "",
    specialisation: "",
  });

  const [faculties, setFaculties] = useState<string[]>([]);
  const [prereqOptions, setPrereqOptions] = useState<string[]>([]);
  const [isPrereqOpen, setIsPrereqOpen] = useState(false);
  const [isLectureOpen, setIsLectureOpen] = useState(false);
  const [specialisationCodes, setSpecialisationCodes] = useState<string[]>([]);

  useEffect(() => {
    getFacultyNames()
      .then((names) => {
        setFaculties(names);
      })
      .catch((err) => {
        console.error("Error fetching faculties", err);
        setFaculties([]);
      });

    getPrerequisiteCourses()
      .then((courses) => {
        setPrereqOptions(courses);
      })
      .catch((err) => {
        console.error("Error fetching prerequisite courses", err);
        setPrereqOptions([]);
      });

    getSpecialisations()
      .then((specs) => {
        const codes = specs.map((s) => s.code).filter((c) => c && c.trim().length > 0);
        setSpecialisationCodes(codes);
      })
      .catch((err) => {
        console.error("Error fetching specialisations", err);
        setSpecialisationCodes([]);
      });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { specialisation, prerequisite, ...requiredFields } = form;

    const missing = Object.entries(requiredFields).filter(([, value]) => {
      if (typeof value !== "string") return !value;
      return value.trim().length === 0;
    });

    if (missing.length > 0) {
      alert("Please fill in all required fields before submitting.");
      return;
    }

    const courseCode = `${form.courseDept}${form.courseNumber}`;

    const payload = {
      courseCode,
      name: form.courseName,
      description: form.description,
      year: Number(form.year),
      term: form.term,
      faculty: form.faculty,
      credits: Number(form.credits),
      capacity: Number(form.capacity),
    };

    try {
      const created = await createCourse(payload);

      // If prerequisites are selected, create course-prerequisite mappings
      if (form.prerequisite && form.prerequisite.trim().length > 0) {
        const selectedLabels = form.prerequisite
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s.length > 0);

        // Each label is "CODE - Name"; extract CODE to send to backend
        const selectedCodes = selectedLabels
          .map((label) => label.split(" - ")[0])
          .filter((code) => code.length > 0);

        if (selectedCodes.length > 0) {
          try {
            await createCoursePrerequisites(courseCode, selectedCodes);
          } catch (err) {
            console.error("Error creating course prerequisites", err);
          }
        }
      }

      // If a specialisation is selected, create specialisation-course mapping
      if (form.specialisation && form.specialisation.trim().length > 0) {
        try {
          await createSpecialisationCourse(form.specialisation, courseCode);
        } catch (err) {
          console.error("Error creating specialisation-course mapping", err);
        }
      }

      // Create course schedule entries if lectureTiming, room and building are provided
      if (
        form.lectureTiming.trim().length > 0 &&
        form.roomNumber.trim().length > 0 &&
        form.building.trim().length > 0
      ) {
        const slotMap: Record<
          string,
          { day: string; time: string; endTime: string }
        > = {
          "Monday 8-9:30 AM": { day: "Monday", time: "08:00:00", endTime: "09:30:00" },
          "Monday 9:45-11:15 AM": { day: "Monday", time: "09:45:00", endTime: "11:15:00" },
          "Monday 11:30 AM-1 PM": { day: "Monday", time: "11:30:00", endTime: "13:00:00" },
          "Monday 2:15-3:45 PM": { day: "Monday", time: "14:15:00", endTime: "15:45:00" },
          "Monday 3:45-5:15 PM": { day: "Monday", time: "15:45:00", endTime: "17:15:00" },
          "Tuesday 8-9:30 AM": { day: "Tuesday", time: "08:00:00", endTime: "09:30:00" },
          "Tuesday 9:45-11:15 AM": { day: "Tuesday", time: "09:45:00", endTime: "11:15:00" },
          "Tuesday 11:30 AM-1 PM": { day: "Tuesday", time: "11:30:00", endTime: "13:00:00" },
          "Tuesday 2:15-3:45 PM": { day: "Tuesday", time: "14:15:00", endTime: "15:45:00" },
          "Tuesday 3:45-5:15 PM": { day: "Tuesday", time: "15:45:00", endTime: "17:15:00" },
          "Wednesday 8-9:30 AM": { day: "Wednesday", time: "08:00:00", endTime: "09:30:00" },
          "Wednesday 9:45-11:15 AM": { day: "Wednesday", time: "09:45:00", endTime: "11:15:00" },
          "Wednesday 11:30 AM-1 PM": { day: "Wednesday", time: "11:30:00", endTime: "13:00:00" },
          "Wednesday 2:15-3:45 PM": { day: "Wednesday", time: "14:15:00", endTime: "15:45:00" },
          "Wednesday 3:45-5:15 PM": { day: "Wednesday", time: "15:45:00", endTime: "17:15:00" },
          "Thursday 8-9:30 AM": { day: "Thursday", time: "08:00:00", endTime: "09:30:00" },
          "Thursday 9:45-11:15 AM": { day: "Thursday", time: "09:45:00", endTime: "11:15:00" },
          "Thursday 11:30 AM-1 PM": { day: "Thursday", time: "11:30:00", endTime: "13:00:00" },
          "Thursday 2:15-3:45 PM": { day: "Thursday", time: "14:15:00", endTime: "15:45:00" },
          "Thursday 3:45-5:15 PM": { day: "Thursday", time: "15:45:00", endTime: "17:15:00" },
          "Friday 8-9:30 AM": { day: "Friday", time: "08:00:00", endTime: "09:30:00" },
          "Friday 9:45-11:15 AM": { day: "Friday", time: "09:45:00", endTime: "11:15:00" },
          "Friday 11:30 AM-1 PM": { day: "Friday", time: "11:30:00", endTime: "13:00:00" },
          "Friday 2:15-3:45 PM": { day: "Friday", time: "14:15:00", endTime: "15:45:00" },
          "Friday 3:45-5:15 PM": { day: "Friday", time: "15:45:00", endTime: "17:15:00" },
          "Saturday 8-9:30 AM": { day: "Saturday", time: "08:00:00", endTime: "09:30:00" },
          "Saturday 9:45-11:15 AM": { day: "Saturday", time: "09:45:00", endTime: "11:15:00" },
          "Saturday 11:30 AM-1 PM": { day: "Saturday", time: "11:30:00", endTime: "13:00:00" },
          "Saturday 2:15-3:45 PM": { day: "Saturday", time: "14:15:00", endTime: "15:45:00" },
          "Saturday 3:45-5:15 PM": { day: "Saturday", time: "15:45:00", endTime: "17:15:00" },
        };

        const selectedSlots = form.lectureTiming
          .split(",")
          .map((s) => s.trim())
          .filter((s) => s.length > 0);

        for (const slot of selectedSlots) {
          const mapping = slotMap[slot];
          if (!mapping) continue;

          try {
            await createCourseSchedule({
              course: { courseId: created.courseId },
              day: mapping.day,
              time: mapping.time,
              endTime: mapping.endTime,
              building: form.building,
              room: form.roomNumber,
            });
          } catch (err) {
            console.error("Error creating course schedule for slot", slot, err);
          }
        }
      }

      alert("Course created successfully.");

      // Clear all fields after successful submission
      setForm({
        courseDept: "",
        courseNumber: "",
        courseName: "",
        description: "",
        year: "",
        term: "",
        faculty: "",
        credits: "",
        capacity: "",
        prerequisite: "",
        lectureTiming: "",
        roomNumber: "",
        building: "",
        specialisation: "",
      });
      setIsPrereqOpen(false);
      setIsLectureOpen(false);
    } catch (err: unknown) {
      console.error("Error creating course", err);

      // If backend returns 409, it means the course code already exists
      if (
        typeof err === "object" &&
        err !== null &&
        "response" in err &&
        (err as any).response?.status === 409
      ) {
        alert(
          "A course with this course code already exists. Please choose a different code."
        );
      } else {
        alert("Failed to create course. Please try again.");
      }
    }
  };
  return (
    <div style={{ padding: "1.5rem" }}>
      <Navbar
        title="Add Course"
        rightButtonLabel="Back"
        onRightButtonClick={onBack}
        showSearch={false}
      />

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "600px",
          margin: "1.5rem auto 0",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
        }}
      >
        <CourseCodeField
          courseDept={form.courseDept}
          courseNumber={form.courseNumber}
          onChange={handleChange}
        />

        <CourseNameField
          value={form.courseName}
          onChange={handleChange}
        />

        <DescriptionField
          value={form.description}
          onChange={handleChange}
        />

        <YearSelectField
          value={form.year}
          onChange={handleChange}
        />

        <TermSelectField
          value={form.term}
          onChange={handleChange}
        />

        <FacultySelectField
          value={form.faculty}
          options={faculties}
          onChange={handleChange}
        />

        <CreditsSelectField
          value={form.credits}
          onChange={handleChange}
        />

        <CapacityField
          value={form.capacity}
          onChange={handleChange}
        />

        <PrerequisiteSelector
          value={form.prerequisite}
          options={prereqOptions}
          isOpen={isPrereqOpen}
          onToggleOpen={() => setIsPrereqOpen((open) => !open)}
          onChangeValue={(value) =>
            setForm((prev) => ({ ...prev, prerequisite: value }))
          }
        />

        <LectureTimingSelector
          value={form.lectureTiming}
          isOpen={isLectureOpen}
          onToggleOpen={() => setIsLectureOpen((open) => !open)}
          onChangeValue={(value) =>
            setForm((prev) => ({ ...prev, lectureTiming: value }))
          }
        />

        <RoomAndBuildingSelector
          roomNumber={form.roomNumber}
          building={form.building}
          lectureTiming={form.lectureTiming}
          onChangeRoomBuilding={(room, building) =>
            setForm((prev) => ({ ...prev, roomNumber: room, building }))
          }
        />

        <SpecialisationSelector
          value={form.specialisation}
          options={specialisationCodes}
          onChange={(value) =>
            setForm((prev) => ({ ...prev, specialisation: value }))
          }
        />

        <button
          type="submit"
          style={{
            marginTop: "0.5rem",
            alignSelf: "flex-start",
            padding: "0.45rem 0.9rem",
            borderRadius: "4px",
            border: "1px solid #333333",
            backgroundColor: "#333333",
            color: "#ffffff",
            fontSize: "0.9rem",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default AddCourse;
