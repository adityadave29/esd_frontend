import axios from "axios";

export interface CreateCourseRequest {
  courseCode: string;
  name: string;
  description: string;
  year: number;
  term: string;
  faculty: string;
  credits: number;
  capacity: number;
}

export interface CreatedCourseResponse {
  courseId: number;
  courseCode: string;
  name: string;
  description: string;
  year: number;
  term: string;
  faculty: string;
  credits: number;
  capacity: number;
}

export const createCourse = async (
  payload: CreateCourseRequest
): Promise<CreatedCourseResponse> => {
  const response = await axios.post<CreatedCourseResponse>(
    "http://localhost:8080/api/createcourse",
    payload
  );
  return response.data;
};
