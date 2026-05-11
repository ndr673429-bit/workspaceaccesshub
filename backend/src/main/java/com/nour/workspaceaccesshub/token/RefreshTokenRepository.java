package com.nour.workspaceaccesshub.token;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.nour.workspaceaccesshub.user.User;

public interface RefreshTokenRepository extends JpaRepository<RefreshToken,Long>{
	Optional<RefreshToken> findByToken(String token);
	void deleteByUser(User user);
}
