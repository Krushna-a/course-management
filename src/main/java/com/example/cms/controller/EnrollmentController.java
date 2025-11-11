package com.example.cms.controller;

import com.example.cms.model.Enrollment;
import com.example.cms.service.EnrollmentService;
import com.example.cms.service.CourseService;
import com.example.cms.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {
    private final EnrollmentService enrollmentService;
    private final StudentService studentService;
    private final CourseService courseService;

    public EnrollmentController(EnrollmentService enrollmentService, StudentService studentService, CourseService courseService) {
        this.enrollmentService = enrollmentService;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    @GetMapping
    public List<Enrollment> list() { return enrollmentService.listAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Enrollment> get(@PathVariable Long id) {
        Enrollment e = enrollmentService.getById(id);
        return e == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(e);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Enrollment enrollment) {
        // basic validation: student and course must exist
        if (studentService.getById(enrollment.getStudentId()) == null) {
            return ResponseEntity.badRequest().body("Invalid studentId");
        }
        if (courseService.getById(enrollment.getCourseId()) == null) {
            return ResponseEntity.badRequest().body("Invalid courseId");
        }
        Enrollment created = enrollmentService.create(enrollment);
        return ResponseEntity.ok(created);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        boolean removed = enrollmentService.delete(id);
        return removed ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @GetMapping("/student/{studentId}")
    public List<Enrollment> byStudent(@PathVariable Long studentId) { return enrollmentService.findByStudentId(studentId); }

    @GetMapping("/course/{courseId}")
    public List<Enrollment> byCourse(@PathVariable Long courseId) { return enrollmentService.findByCourseId(courseId); }
}
