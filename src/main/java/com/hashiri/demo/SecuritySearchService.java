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

	public List<String> findSyumokuOptions() {
		return securityRepository.findSyumokuOptions();
	}

	public List<String> findProductOptions(String syumokuName) {
		return securityRepository.findProductOptions(syumokuName);
	}

	public List<String> findKubunOptions(String syumokuName, String productName) {
		return securityRepository.findKubunOptions(syumokuName, productName);
	}

	public List<Map<String, Object>> search(
			String syumokuName,
			String productName,
			String kubun,
			String securityNumber,
			String branchNumber,
			String startDate,
			String accountingDateFrom,
			String accountingDateTo) {
		return securityRepository.search(
				syumokuName,
				productName,
				kubun,
				securityNumber,
				branchNumber,
				startDate,
				accountingDateFrom,
				accountingDateTo);
	}
}