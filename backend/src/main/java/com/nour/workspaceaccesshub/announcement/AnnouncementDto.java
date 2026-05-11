package com.nour.workspaceaccesshub.announcement;

import java.time.LocalDateTime;

public record AnnouncementDto(
		Long id,
		String title,
		String content,
		LocalDateTime createdAt
		) {

}
