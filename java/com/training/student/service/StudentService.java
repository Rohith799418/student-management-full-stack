package com.training.student.service;

import com.training.student.entity.Student;
import com.training.student.exception.StudentNotFoundException;
import com.training.student.repository.StudentRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StudentService {
    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> getAll() {
        return repository.findAll();
    }

    public Student getById(Long id) {
        return repository.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }

    @Transactional
    public Student create(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw new DataIntegrityViolationException("Email already exists");
        }
        student.setId(null);
        return repository.save(student);
    }

    @Transactional
    public Student update(Long id, Student input) {
        Student existing = getById(id);
        if (repository.existsByEmailAndIdNot(input.getEmail(), id)) {
            throw new DataIntegrityViolationException("Email already exists");
        }
        existing.setFullName(input.getFullName());
        existing.setEmail(input.getEmail());
        existing.setCourse(input.getCourse());
        existing.setAge(input.getAge());
        return repository.save(existing);
    }

    public void delete(Long id) {
        Student existing = getById(id);
        repository.delete(existing);
    }
}
