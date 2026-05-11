package com.nour.workspaceaccesshub.user;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import static com.nour.workspaceaccesshub.user.UserMapper.toDto;

@Service
public class UserService {
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	
	public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		super();
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}
	
	public List<UserDto> getAllusers(){
		return userRepository.findAll()
				.stream()
				.map(UserMapper::toDto)
				.toList();
	}
	
	public UserDto createUser(RegisterRequest request) {
		if(userRepository.existsByEmail(request.email())){
			throw new RuntimeException("Email already exists");
		}
		validateRole(request.role());
		User user=UserMapper.toEntity(request);
		user.setPassword(passwordEncoder.encode(request.password()));
		User savedUser=userRepository.save(user);
		return toDto(savedUser);
	}
	
	public UserDto updateUser(Long id, UpdateUserRequest request) {
		User user=userRepository.findById(id).orElseThrow(()-> new RuntimeException("User not found"));
		validateRole(request.role());
		user.setFullName(request.fullName());
		user.setEmail(request.email());
		user.setRole(request.role());
		User updatedUser=userRepository.save(user);
		return toDto(updatedUser);
	}
	
	public void deleteUser(Long id) {
		if(!userRepository.existsById(id)) {
			throw new RuntimeException("User not found");
		}
		userRepository.deleteById(id);
	}
	
	public void validateRole(String role) {
		if(!role.equals("USER") && !role.equals("ADMIN")) {
			throw new RuntimeException("Role must be either USER or Admin");
		}
	}
}
