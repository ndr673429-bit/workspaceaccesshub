package com.nour.workspaceaccesshub.user;

public record UserDto(
		Long id,
		String fullName,
		String email,
		String role
		) {}
