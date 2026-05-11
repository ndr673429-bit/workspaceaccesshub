package com.nour.workspaceaccesshub.user;

public record UpdateUserRequest(
		String fullName,
		String email,
		String role
		) {

}
