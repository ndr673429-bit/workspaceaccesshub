package com.nour.workspaceaccesshub.auth;

import com.nour.workspaceaccesshub.user.UserDto;

public record AuthResponse(
		String message,
		String accessToken,
		String refreshToken,
		String tokenType,
		UserDto user
		) {

}
