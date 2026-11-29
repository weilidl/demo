package com.hashiri.demo;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
public class JdbcSecurityRepository implements SecurityRepository {
	private final JdbcTemplate jdbcTemplate;

	public JdbcSecurityRepository(JdbcTemplate jdbcTemplate) {
		this.jdbcTemplate = jdbcTemplate;
	}

	@Override
	public List<Map<String, Object>> search(String securityNumber, String typeCode) {
		StringBuilder sql = new StringBuilder(
				"SELECT id, security_number AS securityNumber, type_code AS typeCode, "
						+ "contract_holder AS contractHolder, period FROM securities WHERE 1 = 1");
		List<Object> parameters = new ArrayList<>();

		String numberQuery = normalize(securityNumber);
		if (!numberQuery.isEmpty()) {
			sql.append(" AND security_number LIKE ?");
			parameters.add("%" + numberQuery + "%");
		}

		String codeQuery = normalize(typeCode);
		if (!codeQuery.isEmpty()) {
			sql.append(" AND type_code = ?");
			parameters.add(codeQuery);
		}

		return jdbcTemplate.queryForList(sql.toString(), parameters.toArray());
	}

	private String normalize(String value) {
		return value == null ? "" : value.trim();
	}
}