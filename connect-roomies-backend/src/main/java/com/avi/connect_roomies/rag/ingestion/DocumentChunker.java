package com.avi.connect_roomies.rag.ingestion;

import org.springframework.ai.document.Document;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DocumentChunker {

    private final TokenTextSplitter textSplitter;

    public DocumentChunker() {

        this.textSplitter = TokenTextSplitter.builder()
                .withChunkSize(800)
                .withMinChunkSizeChars(350)
                .withMinChunkLengthToEmbed(5)
                .withMaxNumChunks(10000)
                .withKeepSeparator(true)
                .build();
    }

    public List<Document> chunk(List<Document> documents) {

        if (documents == null || documents.isEmpty()) {
            throw new IllegalArgumentException("Documents cannot be empty");
        }

        List<Document> chunks = textSplitter.apply(documents);

        /*
         * Remove extremely small chunks.
         */
        return chunks.stream()
                .filter(document -> document.getText() != null
                        && document.getText().trim().length() >= 100)
                .toList();
    }
}