package com.hashiri.demo;

import java.util.List;
import java.util.Map;

public interface SecurityRepository {
	List<Map<String, Object>> search(String securityNumber, String typeCode, String branchNumber);
}