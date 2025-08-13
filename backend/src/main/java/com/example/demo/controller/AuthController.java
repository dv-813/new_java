package com.example.demo.controller;

import com.example.demo.model.Employee;
import com.example.demo.repository.UserLoginRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api")
public class AuthController {

    @Autowired
    private UserLoginRepository userLoginRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");
        String role = credentials.get("role");

        Optional<Employee> user = userLoginRepository.findByUserNameAndPasswordAndRole(username, password, role);

        if (user.isPresent()) {
            Employee employee = user.get();
            employee.setPassword(null); // Avoid sending password
            return ResponseEntity.ok(employee);
        } else {
            return ResponseEntity.status(404).body(Map.of("message", "Invalid credentials"));
        }
    }
}
