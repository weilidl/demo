package com.hashiri.demo;

import java.util.List;
import java.util.Map;

public interface SecurityRepository {
	List<String> findSyumokuOptions();

	List<String> findProductOptions(String syumokuName);

	List<String> findKubunOptions(String syumokuName, String productName);

	List<Map<String, Object>> search(
			String syumokuName,
			String productName,
			String kubun,
			String securityNumber,
			String branchNumber,
			String startDate,
			String accountingDateFrom,
			String accountingDateTo);
}