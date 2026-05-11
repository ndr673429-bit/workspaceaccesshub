package com.nour.workspaceaccesshub.request;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user/requests")
public class RequestController {
    private final RequestService requestService;

    public RequestController(RequestService requestService){
        this.requestService = requestService;
    }

    @PostMapping
    public ResponseEntity<RequestDto> createRequest(@RequestBody CreateRequest request){
        return ResponseEntity.ok(requestService.createRequest(request)
        );
    }

    @GetMapping
    public ResponseEntity<List<RequestDto>> getMyRequests(){
        return ResponseEntity.ok(requestService.getMyRequests()
        );
    }
}