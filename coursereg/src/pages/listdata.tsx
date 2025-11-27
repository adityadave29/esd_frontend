import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/presentation/Navbar";

interface Course {
  courseId: number;
  courseCode: string;
  name: string;
  credits: number;
  capacity: number;
  faculty: string;
  year: number;
  term: string;
  description: string;
  // Additional details returned by /api/getcourses/details
  prerequisites?: string[];
  schedules?: {
    day: string;
    time: string;
    endTime?: string;
    building: string;
    room: string;
  }[];
  specialisations?: string[];
}

interface CourseListProps {
  onAddCourse: () => void;
  onLogout: () => void;
}

const CourseList = ({ onAddCourse, onLogout }: CourseListProps) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    axios
      .get<Course[]>("http://localhost:8080/api/getcourses", {
        withCredentials: true,
      })
      .then((response) => {
        setCourses(response.data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        console.error("Error fetching courses:", err);

        if (axios.isAxiosError(err) && !err.response) {
          setError("Server is down. Please try again after some time.");
        } else {
          setError("Failed to load courses");
        }

        setLoading(false);
      });
  }, []);

  const filteredCourses = courses.filter((course) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      course.courseCode.toLowerCase().includes(term) ||
      course.name.toLowerCase().includes(term) ||
      course.faculty.toLowerCase().includes(term) ||
      String(course.year).includes(term) ||
      course.term.toLowerCase().includes(term)
    );
  });

  if (loading) return <p>Loading...</p>;

  if (error)
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ffffff',
        }}
      >
        <div
          style={{
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: '3rem',
            color: '#000000',
            textAlign: 'center',
          }}
        >
          {error}
        </div>
      </div>
    );

  return (
    <div>
      <Navbar
        title="Courses"
        onAddCourse={onAddCourse}
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        onLogout={onLogout}
      />

      {courses.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "1.5rem" }}>
          No courses found.
        </p>
      )}

      {courses.length > 0 && filteredCourses.length === 0 && (
        <p style={{ textAlign: "center", marginTop: "1.5rem" }}>
          No courses match your search.
        </p>
      )}

      {courses.length > 0 && filteredCourses.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "1.5rem",
            backgroundColor: "#f5f5f5",
          }}
        >
          <table
            style={{
              borderCollapse: "collapse",
              width: "100%",
              maxWidth: "1100px",
              backgroundColor: "#ffffff",
              borderRadius: "8px",
              overflow: "hidden",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.06)",
            }}
          >
            <thead>
              <tr
                style={{
                  backgroundColor: "#333333",
                  color: "#ffffff",
                }}
              >
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd" }}>ID</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd" }}>Code</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd", textAlign: "left" }}>Name</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd" }}>Credits</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd" }}>Capacity</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd" }}>Faculty</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd" }}>Year</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd" }}>Term</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd", textAlign: "left", width: "18%" }}>Description</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd", width: "15%" }}>Prerequisites</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", borderRight: "1px solid #dddddd", width: "20%" }}>Schedules</th>
                <th style={{ padding: "0.75rem", borderBottom: "1px solid #dddddd", width: "15%" }}>Specialisations</th>
              </tr>
            </thead>
            <tbody>
              {filteredCourses.map((course, index) => (
                <tr
                  key={course.courseId}
                  style={{
                    borderBottom: "1px solid #e0e0e0",
                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#fafafa",
                    verticalAlign: "top",
                  }}
                >
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0", textAlign: "center" }}>{course.courseId}</td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0", fontWeight: 600 }}>{course.courseCode}</td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0" }}>{course.name}</td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0", textAlign: "center" }}>{course.credits}</td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0", textAlign: "center" }}>{course.capacity}</td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0" }}>{course.faculty}</td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0", textAlign: "center" }}>{course.year}</td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0", textTransform: "capitalize", textAlign: "center" }}>{course.term}</td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0", fontSize: "0.9rem" }}>{course.description}</td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0", borderRight: "1px solid #f0f0f0" }}>
                    {course.prerequisites && course.prerequisites.length > 0 ? (
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "0.25rem",
                        }}
                      >
                        {course.prerequisites.map((p) => (
                          <span
                            key={p}
                            style={{
                              display: "inline-block",
                              padding: "0.25rem 0.6rem",
                              borderRadius: "999px",
                              backgroundColor: "#eef3ff",
                              color: "#1a3a7c",
                              fontSize: "0.8rem",
                              lineHeight: 1.3,
                              maxWidth: "100%",
                              whiteSpace: "normal",
                              wordBreak: "break-word",
                            }}
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span style={{ color: "#888888", fontSize: "0.85rem" }}>None</span>
                    )}
                  </td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0" }}>
                    {course.schedules && course.schedules.length > 0 ? (
                      <ul
                        style={{
                          listStyle: "none",
                          padding: 0,
                          margin: 0,
                          fontSize: "0.85rem",
                          color: "#333333",
                        }}
                      >
                        {course.schedules.map((s, idx) => (
                          <li key={`${course.courseId}-sched-${idx}`} style={{ marginBottom: "0.25rem" }}>
                            <span style={{ fontWeight: 600 }}>{s.day}</span>{" "}
                            {s.time}
                            {s.endTime ? `–${s.endTime}` : ""} {" @ "}
                            <span>{s.building} {s.room}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span style={{ color: "#888888", fontSize: "0.85rem" }}>None</span>
                    )}
                  </td>
                  <td style={{ padding: "0.75rem", borderBottom: "1px solid #f0f0f0" }}>
                    {course.specialisations && course.specialisations.length > 0 ? (
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "0.25rem",
                        }}
                      >
                        {course.specialisations.map((s) => (
                          <span
                            key={s}
                            style={{
                              display: "inline-block",
                              padding: "0.25rem 0.6rem",
                              borderRadius: "999px",
                              backgroundColor: "#e7f7f0",
                              color: "#176b4d",
                              fontSize: "0.8rem",
                              lineHeight: 1.3,
                              maxWidth: "100%",
                              whiteSpace: "normal",
                              wordBreak: "break-word",
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span style={{ color: "#888888", fontSize: "0.85rem" }}>None</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CourseList;
