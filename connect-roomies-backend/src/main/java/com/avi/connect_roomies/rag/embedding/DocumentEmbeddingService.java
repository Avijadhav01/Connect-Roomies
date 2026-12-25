package com.avi.connect_roomies.rag.embedding;

import org.springframework.ai.document.Document;
import org.springframework.ai.embedding.EmbeddingModel;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class DocumentEmbeddingService {

    private final EmbeddingModel embeddingModel;

    public DocumentEmbeddingService(EmbeddingModel embeddingModel) {
        this.embeddingModel = embeddingModel;
    }

    /**
     * Generates an embedding vector for every document/chunk.
     *
     * @param documents list of document chunks
     * @return list of embedding vectors
     */
    public List<float[]> generateEmbeddings(List<Document> documents) {

        List<float[]> embeddings = new ArrayList<>();

        for (Document document : documents) {

            if (document.getText() == null ||
                    document.getText().isBlank()) {

                continue;
            }

            float[] embedding =
                    embeddingModel.embed(document);

            embeddings.add(embedding);
        }

        return embeddings;
    }

    /**
     * Generates an embedding for a single document.
     */
    public float[] generateEmbedding(Document document) {

        if (document.getText() == null ||
                document.getText().isBlank()) {

            throw new IllegalArgumentException(
                    "Document text cannot be empty"
            );
        }

        return embeddingModel.embed(document);
    }

    /**
     * Returns the embedding dimension.
     */
    public int getEmbeddingDimension() {
        return embeddingModel.dimensions();
    }

}
