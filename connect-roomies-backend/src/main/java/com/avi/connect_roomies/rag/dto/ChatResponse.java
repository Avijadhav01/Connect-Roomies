package com.avi.connect_roomies.rag.dto;

import java.util.List;

public class ChatResponse {

    private String answer;
    private List<Source> sources;

    public ChatResponse() {
    }

    public ChatResponse(String answer, List<Source> sources) {
        this.answer = answer;
        this.sources = sources;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }

    public List<Source> getSources() {
        return sources;
    }

    public void setSources(List<Source> sources) {
        this.sources = sources;
    }

    public static class Source {

        private String content;
        private String source;
        private Object pageNumber;

        public Source() {
        }

        public Source(
                String content,
                String source,
                Object pageNumber) {

            this.content = content;
            this.source = source;
            this.pageNumber = pageNumber;
        }

        public String getContent() {
            return content;
        }

        public void setContent(String content) {
            this.content = content;
        }

        public String getSource() {
            return source;
        }

        public void setSource(String source) {
            this.source = source;
        }

        public Object getPageNumber() {
            return pageNumber;
        }

        public void setPageNumber(Object pageNumber) {
            this.pageNumber = pageNumber;
        }
    }
}