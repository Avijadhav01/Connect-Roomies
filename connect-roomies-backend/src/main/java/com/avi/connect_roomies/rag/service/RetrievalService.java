package com.avi.connect_roomies.rag.service;

import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RetrievalService {

    private final VectorStore vectorStore;

    public RetrievalService(VectorStore vectorStore) {
        this.vectorStore = vectorStore;
    }

    /**
     * Retrieves the most relevant documents from Pinecone.
     *
     * @param query user's question
     * @param topK number of relevant documents to retrieve
     * @return relevant documents
     */
    public List<Document> retrieve(String query, int topK) {

        if (query == null || query.trim().isEmpty()) {
            throw new IllegalArgumentException("Query cannot be empty.");
        }

        if (topK <= 0) {
            topK = 3;
        }

        SearchRequest searchRequest =
                SearchRequest
                        .builder()
                        .query(query)
                        .topK(topK)
                        .build();

        List<Document> results = vectorStore.similaritySearch(searchRequest);

        double maxDistance = 0.45;

        List<Document> filteredResults = results.stream()
                .filter(document -> {

                    Object distance = document.getMetadata().get("distance");

                    if (distance == null) {
                        return false;
                    }

                    double value = Double.parseDouble(distance.toString());

                    return value <= maxDistance;
                })
                .toList();

//        System.out.println("Query: " + query);
//        System.out.println("Retrieved documents: " + results.size());
//        System.out.println("Relevant documents: " + filteredResults.size());

        return filteredResults;
    }

}