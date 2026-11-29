package com.hashiri.demo;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/securities")
public class SecuritySearchController {
	private final SecuritySearchService securitySearchService;

	public SecuritySearchController(SecuritySearchService securitySearchService) {
		this.securitySearchService = securitySearchService;
	}

	@GetMapping("/search")
	public List<Map<String, Object>> search(
			@RequestParam(required = false) String securityNumber,
			@RequestParam(required = false) String typeCode,
			@RequestParam(required = false) String branchNumber) {
		return securitySearchService.search(securityNumber, typeCode, branchNumber);
	}
}