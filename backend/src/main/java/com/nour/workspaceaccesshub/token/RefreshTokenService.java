package com.nour.workspaceaccesshub.token;

import java.time.Instant;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.nour.workspaceaccesshub.user.User;

import jakarta.transaction.Transactional;

@Service
public class RefreshTokenService {
	private final RefreshTokenRepository refreshTokenRepository;
	
	@Value("${jwt.refresh-token-expiration}")
	private long refreshTokenExpiration;
	
	public RefreshTokenService(RefreshTokenRepository refreshTokenRepository) {
	    this.refreshTokenRepository = refreshTokenRepository;
	}

	@Transactional
	public RefreshToken createRefreshToken(User user) {
		refreshTokenRepository.deleteByUser(user);
		
		RefreshToken refreshToken=new RefreshToken();
		refreshToken.setUser(user);
		refreshToken.setToken(UUID.randomUUID().toString());
		refreshToken.setExpiryDate(Instant.now().plusMillis(refreshTokenExpiration));
		refreshToken.setRevoked(false);
		refreshToken.setCreatedAt(Instant.now());
		return refreshTokenRepository.save(refreshToken);
	}
	
	public RefreshToken verifyRefreshToken(String token) {
		RefreshToken refreshToken=refreshTokenRepository.findByToken(token)
				.orElseThrow(()->new RuntimeException("Refresh token not found"));
		if(refreshToken.isRevoked()) {
			throw new RuntimeException("Refresh token is revoked");
		}
		if(refreshToken.getExpiryDate().isBefore(Instant.now())) {
			throw new RuntimeException("Refresh token expired");
		}
		return refreshToken;
	}
	
	public void revokeRefreshToken(String token) {
		RefreshToken refreshToken=verifyRefreshToken(token);
		refreshToken.setRevoked(true);
		refreshTokenRepository.save(refreshToken);
	}
}
