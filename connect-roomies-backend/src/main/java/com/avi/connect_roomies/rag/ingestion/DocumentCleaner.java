package com.avi.connect_roomies.rag.ingestion;

import org.springframework.ai.document.Document;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DocumentCleaner {

    /**
     * Cleans extracted PDF text before chunking.
     */
    public List<Document> clean(List<Document> documents) {

        if (documents == null || documents.isEmpty()) {
            throw new IllegalArgumentException("Documents cannot be empty");
        }

        return documents.stream().map(this::cleanDocument).toList();
    }

    private Document cleanDocument(Document document) {

        String text = document.getText();

        if (text == null || text.isBlank()) {
            return document;
        }

        String cleanedText = cleanText(text);

        /*
         * Create a new Document with cleaned text
         * while preserving the existing metadata.
         */
        return Document.builder()
                .id(document.getId())
                .text(cleanedText)
                .metadata(document.getMetadata())
                .build();
    }

    private String cleanText(String text) {

        return text
                // Replace non-breaking spaces
                .replace('\u00A0', ' ')

                // Replace tabs with spaces
                .replace('\t', ' ')

                // Remove excessive spaces
                .replaceAll("[ ]{2,}", " ")

                // Remove spaces around newlines
                .replaceAll(" *\\n *", "\n")

                // Reduce excessive blank lines
                .replaceAll("\\n{3,}", "\n\n")

                // Remove leading/trailing whitespace
                .trim();
    }

}
