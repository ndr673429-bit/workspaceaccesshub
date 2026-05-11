package com.nour.workspaceaccesshub.announcement;

public class AnnouncementMapper {
	public static AnnouncementDto toDto(Announcement announcement) {
		return new AnnouncementDto(
				announcement.getId(),
				announcement.getTitle(),
				announcement.getContent(),
				announcement.getCreatedAt()
				);
	}
	
	public static Announcement toEntity(AnnouncementRequest request) {
		Announcement announcement=new Announcement();
		announcement.setTitle(request.title());
		announcement.setContent(request.content());
		return announcement;
	}
}
