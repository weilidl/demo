-- 初次建立项目数据库时，在 MySQL Workbench 中手动执行一次。
-- 仅用于新建的空数据库；不要对已存在并含有数据的数据库重复执行。

CREATE DATABASE IF NOT EXISTS insurance_security
    CHARACTER SET utf8mb4;

USE insurance_security;

CREATE TABLE securities (
    id BIGINT NOT NULL AUTO_INCREMENT,
    security_number VARCHAR(50) NOT NULL,
    type_code VARCHAR(20) NOT NULL,
    contract_holder VARCHAR(255),
    period VARCHAR(100),
    PRIMARY KEY (id),
    INDEX idx_securities_security_number (security_number),
    INDEX idx_securities_type_code (type_code)
) CHARACTER SET utf8mb4;

INSERT INTO securities (
    id,
    security_number,
    type_code,
    contract_holder,
    period
) VALUES
(
    1,
    'c123',
    '08',
    '山田 太郎',
    '2026/04/01 ～ 2027/03/31'
),
(
    2,
    'f123',
    '10',
    '株式会社タナカ',
    '2026/05/15 ～ 2027/05/14'
);