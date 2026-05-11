package com.nour.workspaceaccesshub.auth;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
	private final AuthService authService;

	public AuthController(AuthService authService) {
		super();
		this.authService = authService;
	}
	 @PostMapping("/login")
	    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
	        return ResponseEntity.ok(authService.login(request));
	    }

	    @PostMapping("/refresh")
	    public ResponseEntity<AuthResponse> refreshToken(@RequestBody RefreshTokenRequest request) {
	        return ResponseEntity.ok(authService.refreshToken(request));
	    }

	    @PostMapping("/logout")
	    public ResponseEntity<Void> logout(@RequestBody RefreshTokenRequest request) {
	        authService.logout(request);
	        return ResponseEntity.noContent().build();
	    }
}
