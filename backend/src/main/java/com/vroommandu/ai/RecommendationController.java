package com.vroommandu.ai;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "*")
public class RecommendationController {

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final String CARS_JSON_PATH = "../database/cars.json";

    @GetMapping
    public List<Map<String, Object>> getRecommendations(@RequestParam(required = false) Integer userId) {
        try {
            List<Map<String, Object>> cars = objectMapper.readValue(
                    new File(CARS_JSON_PATH),
                    new TypeReference<List<Map<String, Object>>>() {}
            );

            // Simple Recommendation Logic: 
            // If no user behavior history (mocked), return first 4 available cars
            // In a real system, we'd query a database for user bookings
            
            return cars.stream()
                    .filter(car -> "Available".equals(car.get("availability")))
                    .limit(4)
                    .collect(Collectors.toList());
                    
        } catch (IOException e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }
}
