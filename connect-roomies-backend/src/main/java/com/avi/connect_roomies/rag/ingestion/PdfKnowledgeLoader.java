package com.avi.connect_roomies.rag.ingestion;

import org.springframework.ai.document.Document;
import org.springframework.ai.reader.pdf.PagePdfDocumentReader;
import org.springframework.core.io.FileSystemResource;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

@Component
public class PdfKnowledgeLoader {

    public List<Document> load(MultipartFile file) throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("PDF file cannot be empty");
        }

        String originalFilename = file.getOriginalFilename();

        if (originalFilename == null || !originalFilename.toLowerCase().endsWith(".pdf")) {
            throw new IllegalArgumentException("Only PDF files are supported");
        }

        Path tempFile = Files.createTempFile("knowledge-", ".pdf");

        try {

            file.transferTo(tempFile);

            FileSystemResource resource = new FileSystemResource(tempFile);

            PagePdfDocumentReader reader = new PagePdfDocumentReader(resource);

            List<Document> documents = reader.read();

            documents.forEach(document -> {

                document.getMetadata().put("source",originalFilename);

                document.getMetadata().put("document_type","pdf");

                document.getMetadata().put("source_type","knowledge_base");

            });

            return documents;

        } finally {
            Files.deleteIfExists(tempFile);
        }
    }
}