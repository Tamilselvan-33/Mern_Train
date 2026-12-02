const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload.middleware");

const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent
} = require("../controllers/students.controller");
const { validateStudent } = require("../middlewares/validate_student.middleware");


const studentUpload = upload.fields([
  { name: "profileImage", maxCount: 1 },
  { name: "txtFile", maxCount: 1 },
  { name: "pptFile", maxCount: 1 }
]);

router.get("/", getAllStudents);
router.get("/:id", getStudentById);
router.post("/", studentUpload, validateStudent, createStudent);
router.put("/:id", studentUpload, validateStudent, updateStudent);
router.patch("/:id", studentUpload, patchStudent);
router.delete("/:id", deleteStudent);


module.exports = router;
