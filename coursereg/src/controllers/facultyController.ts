import axios from "axios";

interface FacultyEmployee {
  firstName?: string;
  lastName?: string;
  title?: string;
}

export const getFacultyNames = async (): Promise<string[]> => {
  const response = await axios.get<FacultyEmployee[]>(
    "http://localhost:8080/api/employees/faculty/",
    { withCredentials: true }
  );

  const data = response.data || [];

  // Ensure we only return displayable strings like "Arjun Rao"
  return data
    .filter((e) => !e.title || e.title === "Faculty")
    .map((e) => `${e.firstName ?? ""} ${e.lastName ?? ""}`.trim())
    .filter((name) => name.length > 0);
};
