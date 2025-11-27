import axios from "axios";

export interface PrerequisiteCourse {
  courseId: number;
  courseCode: string;
  name: string;
}

export const getPrerequisiteCourses = async (): Promise<string[]> => {
  const response = await axios.get<PrerequisiteCourse[]>(
    "http://localhost:8080/api/prerequisites/courses/",
    { withCredentials: true }
  );

  const data = response.data || [];

  return data.map((c) => `${c.courseCode} - ${c.name}`);
};

export const createCoursePrerequisites = async (
  courseCode: string,
  prerequisiteCodes: string[]
): Promise<void> => {
  await axios.post(
    "http://localhost:8080/api/course-prerequisites/by-codes",
    {
      courseCode,
      prerequisites: prerequisiteCodes,
    },
    { withCredentials: true }
  );
};
