package com.avi.connect_roomies.rag.service;

import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class QdrantStorageService {

    private final VectorStore vectorStore;

    public QdrantStorageService(VectorStore vectorStore) {
        //
        this.vectorStore = vectorStore;
    }

    /**
     * Stores documents in Qdrant.
     *
     * Spring AI will:
     *
     * 1. Take the document content
     * 2. Generate embeddings using the configured EmbeddingModel
     * 3. Store the vector in Qdrant
     * 4. Store document content and metadata as payload
     */
    public void storeDocuments(List<Document> documents) {

        if (documents == null || documents.isEmpty()) {
            throw new IllegalArgumentException("No documents available to store in Qdrant.");
        }

//        System.out.println("Starting Qdrant storage for " + documents.size() + " documents...");

        vectorStore.add(documents);

//        System.out.println("Successfully stored " + documents.size() + " documents in Qdrant.");
    }
}