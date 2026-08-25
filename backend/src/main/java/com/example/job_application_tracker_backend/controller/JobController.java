package com.example.job_application_tracker_backend.controller;

import com.example.job_application_tracker_backend.model.Job;
import com.example.job_application_tracker_backend.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:5173")
public class JobController {

    @Autowired
    private JobRepository jobRepository;

    @GetMapping
    public List<Job> getAllJobs(@RequestParam(required = false) Long userId) {
        if (userId != null) {
            return jobRepository.findByUserId(userId);
        }
        return jobRepository.findAll();
    }

    @PostMapping
    public Job createJob(@RequestBody Job job) {
        return jobRepository.save(job);
    }

    @PutMapping("/{id}")
    public Job updateJobStatus(@PathVariable Long id, @RequestBody Job jobDetails) {
        Optional<Job> optionalJob = jobRepository.findById(id);
        if (optionalJob.isPresent()) {
            Job existingJob = optionalJob.get();
            if(jobDetails.getStatus() != null) {
                existingJob.setStatus(jobDetails.getStatus());
            }
            if(jobDetails.getCompany() != null) {
                existingJob.setCompany(jobDetails.getCompany());
            }
            if(jobDetails.getPosition() != null) {
                existingJob.setPosition(jobDetails.getPosition());
            }
            if(jobDetails.getDateApplied() != null) {
                existingJob.setDateApplied(jobDetails.getDateApplied());
            }
            return jobRepository.save(existingJob);
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void deleteJob(@PathVariable Long id) {
        jobRepository.deleteById(id);
    }
}
