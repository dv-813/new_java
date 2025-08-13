package com.example.demo.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "reports")
public class Report {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String task;

    @Column(name = "`range`")
    private String range;
    private int hours;
    private String notes;

    private LocalDate date;
    private String employeeId;
    private String kraSheet;

    // Getters and Setters
    public Long getId() { return id; }

    public String getTask() { return task; }
    public void setTask(String task) { this.task = task; }

    public String getRange() { return range; }
    public void setRange(String range) { this.range = range; }

    public int getHours() { return hours; }
    public void setHours(int hours) { this.hours = hours; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public String getKraSheet() { return kraSheet; }
    public void setKraSheet(String kraSheet) { this.kraSheet = kraSheet; }
}
