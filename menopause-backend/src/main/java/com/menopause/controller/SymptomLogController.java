package com.menopause.controller;

import com.menopause.model.SymptomLog;
import com.menopause.service.SymptomLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/symptoms")
public class SymptomLogController {

    @Autowired
    private SymptomLogService symptomLogService;

    @PostMapping("/log")
    public ResponseEntity<?> logSymptom(@RequestBody SymptomLog log) {
        try {
            SymptomLog savedLog = symptomLogService.logSymptom(log);
            return ResponseEntity.ok(savedLog);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<SymptomLog>> getUserLogs(@PathVariable String userId) {
        return ResponseEntity.ok(symptomLogService.getUserLogs(userId));
    }
}
