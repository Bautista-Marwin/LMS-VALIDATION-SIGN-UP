import * as studentModel from '../models/studentModel.js';

export const fetchAllStudents = async() =>{
    const students = await studentModel.fetch();
    return students;
}

export const createStudent = async(student) =>{
    if (!student.name?.trim() || !student.program?.trim()) {
        throw new Error("Name and Program are required!");
    }
    const studentId = await studentModel.insert(student);
    return studentId;
}

export const updateStudent = async(student) =>{
    const updatedStudent = await studentModel.update(student);
    return updatedStudent;
}

export const deleteStudent = async(id) =>{
    const deletedStudent = await studentModel.remove(id);
    return deletedStudent;
}