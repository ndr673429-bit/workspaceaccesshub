package com.nour.workspaceaccesshub.request;

import java.time.LocalDateTime;

public record RequestDto(
		Long id,
		String content,
		String status,
		LocalDateTime createdAt,
		Long userId,
		String userFullName,
		String userEmail
		) {

}
