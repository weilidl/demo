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

	@GetMapping("/syumoku-options")
	public List<String> syumokuOptions() {
		return securitySearchService.findSyumokuOptions();
	}

	@GetMapping("/product-options")
	public List<String> productOptions(@RequestParam String syumokuName) {
		return securitySearchService.findProductOptions(syumokuName);
	}

	@GetMapping("/kubun-options")
	public List<String> kubunOptions(
			@RequestParam String syumokuName,
			@RequestParam String productName) {
		return securitySearchService.findKubunOptions(syumokuName, productName);
	}

	@GetMapping("/search")
	public List<Map<String, Object>> search(
			@RequestParam(required = false) String syumokuName,
			@RequestParam(required = false) String typeCode,
			@RequestParam(required = false) String productName,
			@RequestParam(required = false) String kubun,
			@RequestParam(required = false) String securityNumber,
			@RequestParam(required = false) String branchNumber,
			@RequestParam(required = false) String startDate,
			@RequestParam(required = false) String accountingDateFrom,
			@RequestParam(required = false) String accountingDateTo) {
		String targetSyumoku = (syumokuName != null && !syumokuName.trim().isEmpty()) ? syumokuName : typeCode;
		return securitySearchService.search(
				targetSyumoku,
				productName,
				kubun,
				securityNumber,
				branchNumber,
				startDate,
				accountingDateFrom,
				accountingDateTo);
	}
}