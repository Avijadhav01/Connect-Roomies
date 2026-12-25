
package com.avi.connect_roomies.rag.service;

import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PineconeStorageService {

    private final VectorStore vectorStore;

    public PineconeStorageService(VectorStore vectorStore) {
        this.vectorStore = vectorStore;
    }

    /**
     * Stores documents in Pinecone.
     *
     * Spring AI will:
     *
     * 1. Take the document content.
     * 2. Generate embeddings using the configured EmbeddingModel.
     * 3. Store the vectors in Pinecone.
     * 4. Store document content and metadata.
     */
    public void storeDocuments(List<Document> documents) {

        if (documents == null || documents.isEmpty()) {
            throw new IllegalArgumentException(
                    "No documents available to store in Pinecone."
            );
        }

        vectorStore.add(documents);
    }
}
