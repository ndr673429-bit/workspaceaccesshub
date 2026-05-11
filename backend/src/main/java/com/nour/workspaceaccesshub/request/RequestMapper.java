package com.nour.workspaceaccesshub.request;

public class RequestMapper {
    public static RequestDto toDto(Request request) {
        return new RequestDto(
                request.getId(),
                request.getContent(),
                request.getStatus(),
                request.getCreatedAt(),
                request.getUser().getId(),
                request.getUser().getFullName(),
                request.getUser().getEmail()
        );
    }

    public static Request toEntity(CreateRequest createRequest) {
        Request request = new Request();
        request.setContent(createRequest.content());
        return request;
    }
}