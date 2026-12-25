package com.avi.connect_roomies.rag.dto;

public class RetrievalRequest {

    private String query;
    private int topK;

    public RetrievalRequest() {
    }

    public RetrievalRequest(String query, int topK) {
        this.query = query;
        this.topK = topK;
    }

    public String getQuery() {
        return query;
    }

    public void setQuery(String query) {
        this.query = query;
    }

    public int getTopK() {
        return topK;
    }

    public void setTopK(int topK) {
        this.topK = topK;
    }
}