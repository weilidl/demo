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
	public List<String> findSyumokuOptions() {
		String sql = "SELECT DISTINCT syumoku_name "
				+ "FROM chohyo_master "
				+ "WHERE syumoku_name <> '' AND syumoku_name <> '不明' "
				+ "ORDER BY syumoku_name";
		return jdbcTemplate.queryForList(sql, String.class);
	}

	@Override
	public List<String> findProductOptions(String syumokuName) {
		String normalizedSyumoku = normalize(syumokuName);
		if (normalizedSyumoku.isEmpty()) {
			return new ArrayList<>();
		}
		String sql = "SELECT DISTINCT product_name "
				+ "FROM chohyo_master "
				+ "WHERE syumoku_name = ? AND product_name <> '' AND product_name <> '不明' "
				+ "ORDER BY product_name";
		return jdbcTemplate.queryForList(sql, String.class, normalizedSyumoku);
	}

	@Override
	public List<String> findKubunOptions(String syumokuName, String productName) {
		String normalizedSyumoku = normalize(syumokuName);
		String normalizedProduct = normalize(productName);
		if (normalizedSyumoku.isEmpty() || normalizedProduct.isEmpty()) {
			return new ArrayList<>();
		}
		String sql = "SELECT DISTINCT kubun "
				+ "FROM chohyo_master "
				+ "WHERE syumoku_name = ? AND product_name = ? AND kubun <> '' "
				+ "ORDER BY kubun";
		return jdbcTemplate.queryForList(sql, String.class, normalizedSyumoku, normalizedProduct);
	}

	@Override
	public List<Map<String, Object>> search(
			String syumokuName,
			String productName,
			String kubun,
			String securityNumber,
			String branchNumber,
			String startDate,
			String accountingDateFrom,
			String accountingDateTo) {
		StringBuilder sql = new StringBuilder(
				"SELECT s.id, "
						+ "s.WS00_SINKI_IDO_KUBUN AS sinkiIdoKubun, "
						+ "s.WS00_SYUMOKU_CODE AS typeCode, "
						+ "s.WS02_PN_SYOBAN1 AS securityNumber, "
						+ "s.WS02_PN_EDABAN AS branchNumber, "
						+ "s.WS00_HOKEN_SYURUI AS hokenType, "
						+ "s.WS00_KEIYAKU_SYURUI AS chohyoCode, "
						+ "cm.syumoku_name AS syumokuName, "
						+ "cm.kubun AS kubun, "
						+ "cm.product_name AS productName, "
						+ dateKeySql("s.WS02_SYU_SIKI_YY_R", "s.WS02_SYU_SIKI_MM_R", "s.WS02_SYU_SIKI_DD_R") + " AS insuranceStartDate, "
						+ dateKeySql("s.WS01_ATUKAI_YY_R", "s.WS01_ATUKAI_MM_R", "s.WS01_ATUKAI_DD_R") + " AS accountingDate, "
						+ "cm.pattern AS pattern "
						+ "FROM securities s "
						+ "LEFT JOIN chohyo_master cm ON s.WS00_KEIYAKU_SYURUI = cm.chohyo_code "
						+ "WHERE 1=1");
		List<Object> parameters = new ArrayList<>();

		String syumokuQuery = normalize(syumokuName);
		if (!syumokuQuery.isEmpty()) {
			sql.append(" AND cm.syumoku_name = ?");
			parameters.add(syumokuQuery);
		}

		String productQuery = normalize(productName);
		if (!productQuery.isEmpty()) {
			sql.append(" AND cm.product_name = ?");
			parameters.add(productQuery);
		}

		String kubunQuery = normalize(kubun);
		if (!kubunQuery.isEmpty()) {
			sql.append(" AND cm.kubun = ?");
			parameters.add(kubunQuery);
		}

		String securityNumberQuery = normalize(securityNumber);
		if (!securityNumberQuery.isEmpty()) {
			sql.append(" AND s.WS02_PN_SYOBAN1 LIKE ?");
			parameters.add("%" + securityNumberQuery + "%");
		}

		String branchQuery = normalize(branchNumber);
		if (!branchQuery.isEmpty()) {
			sql.append(" AND s.WS02_PN_EDABAN = ?");
			parameters.add(branchQuery);
		}

		Integer normalizedStartDate = parseYmd(startDate);
		if (normalizedStartDate != null) {
			sql.append(" AND ").append(dateKeySql("s.WS02_SYU_SIKI_YY_R", "s.WS02_SYU_SIKI_MM_R", "s.WS02_SYU_SIKI_DD_R")).append(" = ?");
			parameters.add(normalizedStartDate);
		}

		Integer normalizedAccountingDateFrom = parseYmd(accountingDateFrom);
		if (normalizedAccountingDateFrom != null) {
			sql.append(" AND ").append(dateKeySql("s.WS01_ATUKAI_YY_R", "s.WS01_ATUKAI_MM_R", "s.WS01_ATUKAI_DD_R")).append(" >= ?");
			parameters.add(normalizedAccountingDateFrom);
		}

		Integer normalizedAccountingDateTo = parseYmd(accountingDateTo);
		if (normalizedAccountingDateTo != null) {
			sql.append(" AND ").append(dateKeySql("s.WS01_ATUKAI_YY_R", "s.WS01_ATUKAI_MM_R", "s.WS01_ATUKAI_DD_R")).append(" <= ?");
			parameters.add(normalizedAccountingDateTo);
		}

		return jdbcTemplate.queryForList(sql.toString(), parameters.toArray());
	}

	private Integer parseYmd(String value) {
		String digits = normalize(value).replace("-", "").replace("/", "");
		if (!digits.matches("\\d{8}")) {
			return null;
		}
		return Integer.valueOf(digits);
	}

	private static String dateKeySql(String yearColumn, String monthColumn, String dayColumn) {
		return "(CASE WHEN " + yearColumn + " BETWEEN 0 AND 99 THEN " + yearColumn + " + 2000 ELSE " + yearColumn
				+ " END * 10000 + " + monthColumn + " * 100 + " + dayColumn + ")";
	}

	private String normalize(String value) {
		return value == null ? "" : value.trim();
	}
}
