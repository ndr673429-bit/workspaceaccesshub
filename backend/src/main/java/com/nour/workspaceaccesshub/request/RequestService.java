package com.nour.workspaceaccesshub.request;

import com.nour.workspaceaccesshub.security.CustomUserDetails;
import com.nour.workspaceaccesshub.user.User;
import com.nour.workspaceaccesshub.user.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class RequestService{
    private final RequestRepository requestRepository;
    private final UserRepository userRepository;

    public RequestService(RequestRepository requestRepository, UserRepository userRepository){
        this.requestRepository = requestRepository;
        this.userRepository = userRepository;
    }

    public RequestDto createRequest(CreateRequest createRequest) {
        User currentUser=getCurrentUser();
        Request request=RequestMapper.toEntity(createRequest);
        request.setUser(currentUser);
        request.setStatus("PENDING");
        request.setCreatedAt(LocalDateTime.now());
        Request savedRequest=requestRepository.save(request);
        return RequestMapper.toDto(savedRequest);
    }

    public List<RequestDto> getMyRequests() {
        User currentUser=getCurrentUser();
        return requestRepository.findByUser(currentUser)
                .stream()
                .map(RequestMapper::toDto)
                .toList();
    }

    public List<RequestDto> getAllRequests() {
        return requestRepository.findAll()
                .stream()
                .map(RequestMapper::toDto)
                .toList();
    }

    public RequestDto updateRequestStatus(Long id,UpdateRequestStatus request){
        validateStatus(request.status());
        Request existingRequest=requestRepository.findById(id).orElseThrow(()->new RuntimeException("Request not found"));
        existingRequest.setStatus(request.status());
        Request updatedRequest=requestRepository.save(existingRequest);
        return RequestMapper.toDto(updatedRequest);
    }

    private User getCurrentUser() {
        Object principal = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();
        CustomUserDetails userDetails=(CustomUserDetails)principal;
        return userDetails.getUser();
    }

    private void validateStatus(String status) {
        if (!status.equals("PENDING")&&!status.equals("ACCEPTED")&&!status.equals("REJECTED")) {
            throw new RuntimeException("Status must be PENDING, ACCEPTED, or REJECTED");
        }
    }
}