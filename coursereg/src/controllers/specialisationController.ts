import axios from "axios";

export interface Specialisation {
  specialisation_id: number;
  code: string;
  credits_required: number;
  description: string;
  name: string;
  year: number;
}

export const getSpecialisations = async (): Promise<Specialisation[]> => {
  const response = await axios.get<Specialisation[]>(
    "http://localhost:8080/api/specialisations",
    { withCredentials: true }
  );

  return response.data || [];
};

export const createSpecialisationCourse = async (
  specialisationCode: string,
  courseCode: string
): Promise<void> => {
  await axios.post(
    "http://localhost:8080/api/specialisation-course/by-codes",
    {
      specialisationCode,
      courseCode,
    },
    { withCredentials: true }
  );
};
