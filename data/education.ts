export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  highlights: string[];
}

export const educationData: EducationItem[] = [
  {
    id: "rohini-be-cse",
    degree: "Bachelor of Engineering (B.E.)",
    field: "Computer Science and Engineering",
    institution: "Rohini College of Engineering & Technology",
    location: "Kanyakumari, Tamil Nadu, India",
    period: "2021 – 2025",
    gpa: "8.1 / 10 CGPA",
    highlights: [
      "Core coursework in Data Structures, Algorithms, Database Management Systems, Computer Networks, and Software Engineering.",
      "Strengthened analytical thinking and problem-solving skills through programming assignments, technical coursework, and collaborative academic activities.",
      "Consistently maintained strong academic standing with an 8.1 CGPA across 8 semesters.",
    ],
  },
];
