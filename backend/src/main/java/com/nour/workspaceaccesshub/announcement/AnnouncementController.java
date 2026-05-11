package com.nour.workspaceaccesshub.announcement;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/announcements")
public class AnnouncementController {
	private final AnnouncementService announcementService;

	public AnnouncementController(AnnouncementService announcementService) {
		super();
		this.announcementService = announcementService;
	}
	
	@GetMapping
	public ResponseEntity<List<AnnouncementDto>> getAllAnnouncements(){
		return ResponseEntity.ok(announcementService.getAllAnnouncements());
	}
}
