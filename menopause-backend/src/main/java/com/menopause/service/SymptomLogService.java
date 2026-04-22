package com.menopause.service;

import com.menopause.model.SymptomLog;
import com.menopause.repository.SymptomLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SymptomLogService {

    @Autowired
    private SymptomLogRepository symptomLogRepository;

    public SymptomLog logSymptom(SymptomLog log) {
        return symptomLogRepository.save(log);
    }

    public List<SymptomLog> getUserLogs(String userId) {
        return symptomLogRepository.findByUserIdOrderByTimestampDesc(userId);
    }
}
