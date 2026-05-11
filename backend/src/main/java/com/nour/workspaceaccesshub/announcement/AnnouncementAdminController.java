package com.nour.workspaceaccesshub.announcement;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/announcements")
public class AnnouncementAdminController {
	private final AnnouncementService announcementService;

	public AnnouncementAdminController(AnnouncementService announcementService) {
		super();
		this.announcementService = announcementService;
	}
	
	@PostMapping
	public ResponseEntity<AnnouncementDto> createAnnouncement(@RequestBody AnnouncementRequest request){
		return ResponseEntity.ok(announcementService.createAnnouncement(request));
	}
	
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteAnnouncement(@PathVariable Long id){
		announcementService.deleteAnnouncement(id);
		return ResponseEntity.noContent().build();
	}
}
