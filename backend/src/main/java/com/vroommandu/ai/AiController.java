package com.vroommandu.ai;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AiController {

    @Autowired
    private CarRentalAI carRentalAI;

    @PostMapping("/analyze")
    public String analyze(@RequestBody AnalyzeRequest request) {
        return carRentalAI.analyzeRental(request.getPhotoPath(), request.getUserQuery());
    }

    public static class AnalyzeRequest {
        private String photoPath;
        private String userQuery;

        public String getPhotoPath() { return photoPath; }
        public void setPhotoPath(String photoPath) { this.photoPath = photoPath; }
        public String getUserQuery() { return userQuery; }
        public void setUserQuery(String userQuery) { this.userQuery = userQuery; }
    }
}
