package com.example.job_application_tracker_backend.controller;

import com.example.job_application_tracker_backend.model.User;
import com.example.job_application_tracker_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody User user) {
        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            return ResponseEntity.badRequest().body("Error: Username is already taken!");
        }

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("Error: Email is already in use!");
        }

        // In a real application, you MUST hash the password here (e.g., using BCrypt).
        // For this local showcase, we're storing it directly or doing a very simple hash.
        // We will store it directly for simplicity since we don't have spring-security installed.
        User newUser = new User(user.getUsername(), user.getEmail(), user.getPassword());

        userRepository.save(newUser);
        
        return ResponseEntity.ok(newUser); // Returning the user (password included) is bad practice, but OK for this simple demo
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody User loginRequest) {
        Optional<User> user = userRepository.findByUsername(loginRequest.getUsername());
        
        if (user.isPresent()) {
            if (user.get().getPassword().equals(loginRequest.getPassword())) {
                return ResponseEntity.ok(user.get());
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Password");
            }
        }
        
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not found");
    }
}
