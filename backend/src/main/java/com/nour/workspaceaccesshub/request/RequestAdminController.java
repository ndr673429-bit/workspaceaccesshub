package com.nour.workspaceaccesshub.request;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/requests")
public class RequestAdminController {
    private final RequestService requestService;

    public RequestAdminController(RequestService requestService){
        this.requestService = requestService;
    }

    @GetMapping
    public ResponseEntity<List<RequestDto>> getAllRequests(){
        return ResponseEntity.ok(requestService.getAllRequests()
        );
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<RequestDto> updateRequestStatus(@PathVariable Long id,@RequestBody UpdateRequestStatus request){
        return ResponseEntity.ok(requestService.updateRequestStatus(id, request)
        );
    }
}