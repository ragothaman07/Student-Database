package com.rago.student_spring.service;


import com.rago.student_spring.Repository.StudentRepo;
import com.rago.student_spring.mode.Student;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class StudentService {
    @Autowired
    private StudentRepo studentRepo;



    public Student saveStudent(Student student) {
        return studentRepo.save(student);
    }

    public List<Student> getStudents(String sortBy) {
        if (sortBy != null && !sortBy.isBlank()) {
            return studentRepo.findAll(Sort.by(Sort.Direction.ASC, sortBy));
        } else {
            return studentRepo.findAll();
        }
    }
    public Student updateStudent(Long id, Student updatedStudent) {
        return studentRepo.findById(id).map(student -> {
            student.setName(updatedStudent.getName());
            student.setDept(updatedStudent.getDept());
            student.setCgpa(updatedStudent.getCgpa());
            return studentRepo.save(student);
        }).orElseThrow(() -> new RuntimeException("Student not found with id " + id));
    }


    public void deleteStudent(Long id) {
        studentRepo.deleteById(id);
    }


}
