package com.nour.workspaceaccesshub.user;

public record RegisterRequest(
        String fullName,
        String email,
        String password, 
        String role
) {
}