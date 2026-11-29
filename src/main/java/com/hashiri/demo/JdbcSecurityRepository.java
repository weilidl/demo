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
	public List<Map<String, Object>> search(String securityNumber, String typeCode, String branchNumber) {
		String sql = "SELECT id, "
				+ "WS00_SINKI_IDO_KUBUN AS sinkiIdoKubun, "
				+ "WS00_SYUMOKU_CODE AS typeCode, "
				+ "WS02_PN_SYOBAN1 AS securityNumber, "
				+ "WS02_PN_EDABAN AS branchNumber, "
				+ "WS00_HOKEN_SYURUI AS hokenType, "
				+ "WS00_KEIYAKU_SYURUI AS contractType "
				+ "FROM securities "
				+ "WHERE WS00_SYUMOKU_CODE = ? AND WS02_PN_SYOBAN1 = ?";
		List<Object> parameters = new ArrayList<>();
		parameters.add(normalize(typeCode));
		parameters.add(normalize(securityNumber));

		String branchQuery = normalize(branchNumber);
		if (!branchQuery.isEmpty()) {
			sql += " AND WS02_PN_EDABAN = ?";
			parameters.add(branchQuery);
		}

		return jdbcTemplate.queryForList(sql, parameters.toArray());
	}

	private String normalize(String value) {
		return value == null ? "" : value.trim();
	}
}