package com.menopause.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Document(collection = "symptom_logs")
public class SymptomLog {
    @Id
    private String id;
    private String userId;
    private String symptom; // e.g., Hot Flash, Mood Swing, Sleep Issue
    private int intensity; // 1 to 5
    private String notes;
    private LocalDateTime timestamp;

    public SymptomLog() {
        this.timestamp = LocalDateTime.now();
    }

    public SymptomLog(String userId, String symptom, int intensity, String notes) {
        this.userId = userId;
        this.symptom = symptom;
        this.intensity = intensity;
        this.notes = notes;
        this.timestamp = LocalDateTime.now();
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    public String getSymptom() { return symptom; }
    public void setSymptom(String symptom) { this.symptom = symptom; }
    public int getIntensity() { return intensity; }
    public void setIntensity(int intensity) { this.intensity = intensity; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}
