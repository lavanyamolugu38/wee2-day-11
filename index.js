const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// In-memory students array
let students = [
  {
    id: 1,
    name: "Lavanya",
    course: "Full Stack Development",
  },
  {
    id: 2,
    name: "Rahul",
    course: "Java",
  },
  {
    id: 3,
    name: "Priya",
    course: "Python",
  },
];

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to Student Management API");
});

// GET All Students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// GET Student by ID
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const student = students.find((stu) => stu.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.status(200).json(student);
});

// POST Student
app.post("/students", (req, res) => {
  console.log(req.body);

  const { name, course } = req.body || {};

  if (!name || !course) {
    return res.status(400).json({
      message: "Please provide both name and course",
    });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    course,
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent,
  });
});

// PUT Student
app.put("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const { name, course } = req.body || {};

  if (!name || !course) {
    return res.status(400).json({
      message: "Please provide both name and course",
    });
  }

  const student = students.find((stu) => stu.id === id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  student.name = name;
  student.course = course;

  res.status(200).json({
    message: "Student updated successfully",
    student,
  });
});

// DELETE Student
app.delete("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const index = students.findIndex((stu) => stu.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  students.splice(index, 1);

  res.status(200).json({
    message: "Student deleted successfully",
  });
});

// GET Students by Course
app.get("/students/course/:course", (req, res) => {
  const course = req.params.course;

  const filteredStudents = students.filter(
    (stu) => stu.course.toLowerCase() === course.toLowerCase()
  );

  if (filteredStudents.length === 0) {
    return res.status(404).json({
      message: "No students found for this course",
    });
  }

  res.status(200).json(filteredStudents);
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});