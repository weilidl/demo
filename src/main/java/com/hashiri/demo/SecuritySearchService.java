package com.hashiri.demo;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

@Service
public class SecuritySearchService {
	private final SecurityRepository securityRepository;

	public SecuritySearchService(SecurityRepository securityRepository) {
		this.securityRepository = securityRepository;
	}

	public List<Map<String, Object>> search(String securityNumber, String typeCode, String branchNumber) {
		return securityRepository.search(securityNumber, typeCode, branchNumber);
	}
}