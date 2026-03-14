
package com.college.demo;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/students")
@CrossOrigin("*")
public class StudentController {

    private final StudentRepository repo;

    public StudentController(StudentRepository repo){
        this.repo = repo;
    }

    @GetMapping
    public List<Student> getAll(){
        return repo.findAll();
    }

    @PostMapping
    public Student create(@RequestBody Student s){
        return repo.save(s);
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @RequestBody Student s){
        Student existing = repo.findById(id).orElseThrow();
        existing.setName(s.getName());
        existing.setCourse(s.getCourse());
        return repo.save(existing);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id){
        repo.deleteById(id);
    }
}
