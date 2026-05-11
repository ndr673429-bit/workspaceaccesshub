package com.nour.workspaceaccesshub.user;

public class UserMapper {
	public static UserDto toDto(User user) {
		return new UserDto(
				user.getId(),
				user.getFullName(),
				user.getEmail(),
				user.getRole()
				);
	}
	public static User toEntity(RegisterRequest request) {
		User user=new User();
		user.setFullName(request.fullName());
		user.setEmail(request.email());
		//notice I didn't add password here as password handling is in service layer
		user.setRole(request.role());
		return user;
	}
}
