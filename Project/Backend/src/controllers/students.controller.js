const mongoose = require("mongoose");
const Student = require("../models/student.model");
const cloudinary = require("../config/cloudinary");

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);



const upload_to_cloudinary = (file_buffer, folder = "student_profiles", resource_type = "image") => {
  return new Promise((resolve, reject) => {
    const upload_stream = cloudinary.uploader.upload_stream({
       folder,
       resource_type
    }, (error, result) => {
      if (error) {
        reject(error);
      } else {
        resolve(result);
      }
    });
    upload_stream.end(file_buffer);
  });
};

const destroy_from_cloudinary = async (public_id, resource_type = "image") => {
  if (public_id && public_id.trim()) {
    await cloudinary.uploader.destroy(public_id, { resource_type });
  }
};

const cleanup_uploaded_files = async ({ image_data, ppt_data }) => {
  await destroy_from_cloudinary(image_data?.public_id, "image");
  await destroy_from_cloudinary(ppt_data?.public_id, "raw");
};

const upload_student_files = async (files) => {
  const uploaded = { image_data: null, ppt_data: null, notes: undefined };
  try {
    if (files?.profileImage?.[0]) {
      uploaded.image_data = await upload_to_cloudinary(files.profileImage[0].buffer, "student_profiles", "image");
    }
    if (files?.pptFile?.[0]) {
      uploaded.ppt_data = await upload_to_cloudinary(files.pptFile[0].buffer, "student_ppts", "raw");
    }
    if (files?.txtFile?.[0]) {
      uploaded.notes = files.txtFile[0].buffer.toString("utf-8");
    }
    return uploaded;
  } catch (err) {
    await cleanup_uploaded_files(uploaded);
    throw err;
  }
};


const getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find();
    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (err) {
    next(err);
  }
};


const getStudentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID format."
      });
    }
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with id ${id} not found.`
      });
    }
    res.status(200).json({
      success: true,
      data: student
    });
  } catch (err) {
    next(err);
  }
};
const createStudent = async (req, res, next) => {
  let uploaded = { image_data: null, ppt_data: null };
  try {
    uploaded = await upload_student_files(req.files);
    const { image_data, ppt_data, notes } = uploaded;
    const { name, course, year } = req.body;

    const newStudent = await Student.create({
      name,
      course,
      year,
      profile_image: image_data ? image_data.secure_url : "",
      image_public_id: image_data?.public_id || "",
      ppt_file: ppt_data ? ppt_data.secure_url : "",
      ppt_public_id: ppt_data?.public_id || "",
      notes: notes ?? ""
    });
    res.status(201).json({
      success: true,
      message: "studentdata created ",
      data: newStudent
    });
  } catch (err) {
    await cleanup_uploaded_files(uploaded);
    next(err);
  }
};


const apply_student_update = async (req, res, next, { isPatch = false } = {}) => {
  let uploaded = { image_data: null, ppt_data: null };
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student id"
      });
    }

    const existingStudent = await Student.findById(id);
    if (!existingStudent) {
      return res.status(404).json({
        success: false,
        message: `Student id ${id} not found.`
      });
    }

    const body = req.body || {};
    const updateData = {};

    if (isPatch) {
      for (const field of ["name", "course", "year", "notes"]) {
        if (body[field] !== undefined) {
          updateData[field] = body[field];
        }
      }
    } else {
      updateData.name = body.name;
      updateData.course = body.course;
      updateData.year = body.year;
    }

    const hasFiles = Boolean(
      req.files?.profileImage?.[0] ||
      req.files?.pptFile?.[0] ||
      req.files?.txtFile?.[0]
    );

    if (isPatch && Object.keys(updateData).length === 0 && !hasFiles) {
      return res.status(400).json({
        success: false,
        message: "No fields or files provided to update."
      });
    }

    uploaded = await upload_student_files(req.files);
    const { image_data, ppt_data, notes } = uploaded;

    if (image_data) {
      updateData.profile_image = image_data.secure_url;
      updateData.image_public_id = image_data.public_id;
    }
    if (ppt_data) {
      updateData.ppt_file = ppt_data.secure_url;
      updateData.ppt_public_id = ppt_data.public_id;
    }
    if (notes !== undefined) {
      updateData.notes = notes;
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      isPatch ? { $set: updateData } : updateData,
      { returnDocument: "after", runValidators: true }
    );

    if (image_data) {
      await destroy_from_cloudinary(existingStudent.image_public_id, "image");
    }
    if (ppt_data) {
      await destroy_from_cloudinary(existingStudent.ppt_public_id, "raw");
    }

    res.status(200).json({
      success: true,
      message: "data updated",
      data: updatedStudent
    });
  } catch (err) {
    await cleanup_uploaded_files(uploaded);
    next(err);
  }
};


const updateStudent = (req, res, next) => apply_student_update(req, res, next, { isPatch: false });


const patchStudent = (req, res, next) => apply_student_update(req, res, next, { isPatch: true });


const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID format."
      });
    }
    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: `Student id ${id} not found.`
      });
    }
    res.status(200).json({
      success: true,
      message: "data deleted",
      data: deletedStudent
    });
  } catch (err) {
    next(err);
  }
};


module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent
};
