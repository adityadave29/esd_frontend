import axios from "axios";

export interface CourseSchedule {
  id: number;
  building: string;
  day: string;
  time: string; // e.g. "08:00:00"
  courseId: number;
  room: string;
}

export const getCourseSchedule = async (): Promise<CourseSchedule[]> => {
  const response = await axios.get<CourseSchedule[]>(
    "http://localhost:8080/api/course-schedule/"
  );
  return response.data || [];
};

export interface CreateCourseScheduleRequest {
  course: { courseId: number };
  day: string;
  time: string;
  endTime: string;
  building: string;
  room: string;
}

export const createCourseSchedule = async (
  payload: CreateCourseScheduleRequest
): Promise<void> => {
  await axios.post("http://localhost:8080/api/course-schedule", payload);
};
