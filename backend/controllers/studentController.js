import * as studentService from "../services/studentService.js";

export const fetchAllStudents = async (req, res) => {
    try {
        const students = await studentService.fetchAllStudents();
        res.status(200).json(students);
    } catch (e) {
        console.error(e);
        res.status(500).json({
            error: e.message || "Internal Server Error"
        });
    }
};

export const createStudent = async (req, res) => {
    const { name, program } = req.body ?? {};

    try {
        const studentId = await studentService.createStudent({ name, program });
        res.status(201).json({
            success: true,
            message: "Student added successfully",
            id: studentId
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({
            error: e.message || "Internal Server Error"
        });
    }
};

export const editStudent = async (req, res) => {
    const { name, program } = req.body ?? {};
    const { id } = req.params;

    try {
        const updatedStudent = await studentService.updateStudent({
            id: parseInt(id),
            name,
            program
        });
        res.status(200).json({
            success: true,
            message: "Student updated successfully",
            affectedRows: updatedStudent
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({
            error: e.message || "Internal Server Error"
        });
    }
};

export const deleteStudent = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedStudent = await studentService.deleteStudent(parseInt(id));
        res.status(200).json({
            success: true,
            message: "Student deleted successfully",
            affectedRows: deletedStudent
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({
            error: e.message || "Internal Server Error"
        });
    }
};