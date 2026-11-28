package com.hashiri.demo;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class LoginController {

	private static final String DEMO_USERNAME = "admin";
	private static final String DEMO_PASSWORD = "123456";

	@PostMapping("/api/login")
	public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest request) {
		if (request.username() == null || request.password() == null
				|| request.username().isBlank() || request.password().isBlank()) {
			return ResponseEntity.badRequest()
					.body(new LoginResponse(false, "ユーザー名とパスワードを入力してください。"));
		}

		if (!DEMO_USERNAME.equals(request.username()) || !DEMO_PASSWORD.equals(request.password())) {
			return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
					.body(new LoginResponse(false, "ユーザー名またはパスワードが正しくありません。"));
		}

		return ResponseEntity.ok(new LoginResponse(true, "ログインしました。"));
	}

	public record LoginRequest(String username, String password) {
	}

	public record LoginResponse(boolean success, String message) {
	}
}
