package com.avi.connect_roomies.rag.service;

import com.avi.connect_roomies.rag.ingestion.PdfKnowledgeLoader;
import com.avi.connect_roomies.rag.ingestion.DocumentChunker;
import com.avi.connect_roomies.rag.ingestion.DocumentCleaner;

import org.springframework.ai.document.Document;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class KnowledgeIngestionService {

    private final PdfKnowledgeLoader pdfKnowledgeLoader;
    private final DocumentCleaner documentCleaner;
    private final DocumentChunker documentChunker;
    private final PineconeStorageService pineconeStorageService;

    public KnowledgeIngestionService(
            PdfKnowledgeLoader pdfKnowledgeLoader,
            DocumentCleaner documentCleaner,
            DocumentChunker documentChunker,
            PineconeStorageService pineconeStorageService) {

        this.pdfKnowledgeLoader = pdfKnowledgeLoader;
        this.documentCleaner = documentCleaner;
        this.documentChunker = documentChunker;
        this.pineconeStorageService = pineconeStorageService;
    }

    public List<Document> ingestPdf(
            MultipartFile file) throws IOException {

        // STEP 1: Read PDF
        List<Document> documents = pdfKnowledgeLoader.load(file);

//        System.out.println("PDF pages loaded: " + documents.size());

        // STEP 2: Clean extracted text
        List<Document> cleanedDocuments = documentCleaner.clean(documents);

//        System.out.println("PDF text cleaning completed.");

        // STEP 3: Chunk documents
        List<Document> chunks = documentChunker.chunk(cleanedDocuments);

//        System.out.println("Total chunks created: " + chunks.size());

        // STEP 4: Store chunks in Qdrant
        pineconeStorageService.storeDocuments(chunks);

//        System.out.println("Knowledge successfully stored in Qdrant.");

        return chunks;
    }
}