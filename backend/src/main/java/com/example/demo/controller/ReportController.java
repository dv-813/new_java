package com.example.demo.controller;

import com.example.demo.model.Report;
import com.example.demo.repository.ReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin(origins = "http://localhost:5173") // Allow frontend to connect
public class ReportController {

    @Autowired
    private ReportRepository reportRepository;

    @PostMapping
    public String saveReports(@RequestBody List<Report> reports) {
        reportRepository.saveAll(reports);
        return "Reports submitted successfully";
    }

    @GetMapping("/all")
    public ResponseEntity<?> all() {
        return ResponseEntity.ok(reportRepository.findAll());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        try {
        if (reportRepository.existsById(id)) {
            reportRepository.deleteById(id);
            return ResponseEntity.ok("Deleted successfully.");
        } else {
            return ResponseEntity.status(404).body("Report with ID " + id + " not found.");
        }
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error deleting: " + e.getMessage());
        }
    }
}
