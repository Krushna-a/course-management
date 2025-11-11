package com.example.cms.service;

import com.example.cms.model.Course;
import com.example.cms.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseService {
    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    public List<Course> listAll() {
        return courseRepository.findAll();
    }

    public Course getById(Long id) {
        Optional<Course> course = courseRepository.findById(id);
        return course.orElse(null);
    }

    public Course create(Course course) {
        return courseRepository.save(course);
    }

    public Course update(Long id, Course updated) {
        Optional<Course> existing = courseRepository.findById(id);
        if (existing.isEmpty()) return null;
        
        Course course = existing.get();
        course.setCode(updated.getCode());
        course.setTitle(updated.getTitle());
        course.setDescription(updated.getDescription());
        return courseRepository.save(course);
    }

    public boolean delete(Long id) {
        if (courseRepository.existsById(id)) {
            courseRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // helper used by DataLoader
    public void saveWithId(Course course) {
        courseRepository.save(course);
    }
}
