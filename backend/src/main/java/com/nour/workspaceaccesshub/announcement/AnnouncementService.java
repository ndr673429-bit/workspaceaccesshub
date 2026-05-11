package com.nour.workspaceaccesshub.announcement;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class AnnouncementService {
	private final AnnouncementRepository announcementRepository;

	public AnnouncementService(AnnouncementRepository announcementRepository) {
		super();
		this.announcementRepository = announcementRepository;
	}
	
	public List<AnnouncementDto> getAllAnnouncements(){
		return announcementRepository.findAll()
				.stream()
				.map(AnnouncementMapper::toDto)
				.toList();
	}
	
	public AnnouncementDto createAnnouncement(AnnouncementRequest request) {
		Announcement announcement=AnnouncementMapper.toEntity(request);
		announcement.setCreatedAt(LocalDateTime.now());
		Announcement savedAnnouncement=announcementRepository.save(announcement);
		return AnnouncementMapper.toDto(savedAnnouncement);
	}
	
	public void deleteAnnouncement(Long id) {
		if(!announcementRepository.existsById(id)) {
			throw new RuntimeException("Announcement not found");
		}
		announcementRepository.deleteById(id);
	}
}
