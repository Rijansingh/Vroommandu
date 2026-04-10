package com.vroommandu.ai;

import dev.langchain4j.model.ollama.OllamaChatModel;
import dev.langchain4j.data.message.UserMessage;
import dev.langchain4j.data.message.ImageContent;
import dev.langchain4j.data.message.TextContent;
import org.springframework.stereotype.Service;

@Service
public class CarRentalAI {
    
    private final OllamaChatModel model;

    public CarRentalAI() {
        this.model = OllamaChatModel.builder()
            .baseUrl("http://localhost:11434")
            .modelName("llama4-maverick")
            .build();
    }

    public String analyzeRental(String photoPath, String userQuery) {
        // High-precision prompt for vehicle inspection and general queries
        String prompt = "You are a professional vehicle inspector for Vroommandu, a luxury car rental in Nepal. " +
                       "First, examine the attached image for any scratches, dents, or damage. " +
                       "Then, answer the following customer question based on your analysis: " + userQuery +
                       "\nBe concise, professional, and helpful.";

        String response = model.generate(
            UserMessage.from(
                TextContent.from(prompt),
                ImageContent.from(photoPath)
            )
        ).content().text();

        System.out.println("AI Response for Vroommandu: " + response);
        return response;
    }
}
