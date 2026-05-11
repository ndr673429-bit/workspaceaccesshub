package com.nour.workspaceaccesshub.auth;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import static com.nour.workspaceaccesshub.user.UserMapper.toDto;
import com.nour.workspaceaccesshub.security.CustomUserDetails;
import com.nour.workspaceaccesshub.security.JwtService;
import com.nour.workspaceaccesshub.token.RefreshToken;
import com.nour.workspaceaccesshub.token.RefreshTokenService;
import com.nour.workspaceaccesshub.user.User;

@Service
public class AuthService {
	private final AuthenticationManager authenticationManager;
	private final JwtService jwtService;
	private final RefreshTokenService refreshTokenService;
	
	public AuthService(AuthenticationManager authenticationManager, JwtService jwtService,
			RefreshTokenService refreshTokenService) {
		super();
		this.authenticationManager = authenticationManager;
		this.jwtService = jwtService;
		this.refreshTokenService = refreshTokenService;
	}
	
	public AuthResponse login(LoginRequest request) {
		Authentication authentication=authenticationManager.authenticate(
				new UsernamePasswordAuthenticationToken(request.email(),request.password())
				);
		CustomUserDetails userDetails=(CustomUserDetails) authentication.getPrincipal();
		String accessToken=jwtService.generateAccessToken(userDetails);
		RefreshToken refreshToken=refreshTokenService.createRefreshToken(userDetails.getUser());
		return new AuthResponse(
				"Login successful",
				accessToken,
				refreshToken.getToken(),
				"Bearer",
				toDto(userDetails.getUser())
				);
	}
	
	public AuthResponse refreshToken(RefreshTokenRequest request) {
		RefreshToken refreshToken=refreshTokenService.verifyRefreshToken(request.refreshToken());
        User user=refreshToken.getUser();
        CustomUserDetails userDetails = new CustomUserDetails(user);
        String newAccessToken =jwtService.generateAccessToken(userDetails);
        return new AuthResponse(
                "Access token refreshed successfully",
                newAccessToken,
                refreshToken.getToken(),
                "Bearer",
                toDto(user)
        );
	}
	public void logout(RefreshTokenRequest request) {
        refreshTokenService.revokeRefreshToken(request.refreshToken());
    }
}
