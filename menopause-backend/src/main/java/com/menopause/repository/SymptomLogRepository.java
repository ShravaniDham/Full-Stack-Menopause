package com.menopause.repository;

import com.menopause.model.SymptomLog;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface SymptomLogRepository extends MongoRepository<SymptomLog, String> {
    List<SymptomLog> findByUserIdOrderByTimestampDesc(String userId);
}
