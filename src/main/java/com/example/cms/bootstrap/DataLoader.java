package com.example.cms.bootstrap;

import com.example.cms.model.Course;
import com.example.cms.model.Enrollment;
import com.example.cms.model.Student;
import com.example.cms.service.CourseService;
import com.example.cms.service.EnrollmentService;
import com.example.cms.service.StudentService;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;

@Component
public class DataLoader {
    private final CourseService courseService;
    private final StudentService studentService;
    private final EnrollmentService enrollmentService;

    public DataLoader(CourseService courseService, StudentService studentService, EnrollmentService enrollmentService) {
        this.courseService = courseService;
        this.studentService = studentService;
        this.enrollmentService = enrollmentService;
    }

    @PostConstruct
    public void load() {
        // No sample data - start with empty courses, students, and enrollments
        // Users can add them via the UI forms
    }
}
