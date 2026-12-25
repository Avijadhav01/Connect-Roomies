package com.avi.connect_roomies.rag.service;

import com.avi.connect_roomies.rag.dto.ChatResponse;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.document.Document;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ChatbotService {

    private final ChatClient chatClient;
    private final RetrievalService retrievalService;

    public ChatbotService(
            ChatClient.Builder chatClientBuilder,
            RetrievalService retrievalService) {

        this.chatClient = chatClientBuilder.build();
        this.retrievalService = retrievalService;
    }

    public ChatResponse chat(String question) {

        // 1. Retrieve relevant documents from Qdrant
        List<Document> documents = retrievalService.retrieve(question, 5);

        // 2. No relevant information found
        if (documents == null || documents.isEmpty()) {
            return new ChatResponse("I don't have enough information to answer that.",List.of());
        }

        // 3. Combine retrieved documents into context
        String context = documents.stream()
                .map(Document::getText)
                .collect(Collectors.joining("\n\n"));

        // 4. Build RAG prompt
        String prompt = """
                You are the Connect Roomies assistant.

                Answer the user's question using ONLY the provided context.

                If the answer cannot be found in the context,
                say exactly: "I don't have enough information to answer that."

                Do not make up information.
                Do not use your own knowledge.

                CONTEXT:
                %s

                USER QUESTION:
                %s
                """.formatted(context, question);

        // 5. Send prompt to Gemini
        String answer = chatClient
                .prompt()
                .user(prompt)
                .call()
                .content();

        // 6. Create sources from retrieved documents
        List<ChatResponse.Source> sources =
                documents.stream()
                        .map(document -> {

                            Object source = document.getMetadata().get("source");
                            Object pageNumber = document.getMetadata().get("page_number");

                            return new ChatResponse.Source(
                                    document.getText(),
                                    source != null ? source.toString() : "Unknown",
                                    pageNumber
                            );
                        })
                        .toList();

        // 7. Return answer + sources
        return new ChatResponse( answer, sources);
    }
}