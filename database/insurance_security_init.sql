CREATE DATABASE IF NOT EXISTS insurance_security
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE insurance_security;

DROP TABLE IF EXISTS securities;

CREATE TABLE securities (
    id BIGINT NOT NULL AUTO_INCREMENT COMMENT '自動採番システム主キーID',
    WS00_SINKI_IDO_KUBUN          VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '新規異動区分',
    WS00_SYUMOKU_CODE             VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '種目コード',
    WS00_HOKEN_SYURUI             VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '保険種類',
    WS00_SYORI_KEY                VARCHAR(20)  NOT NULL DEFAULT '' COMMENT '処理キー',
    WS00_TEISEI_KEY               VARCHAR(20)  NOT NULL DEFAULT '' COMMENT '訂正キー',
    WS00_ZYUSYO_SIYO_FLAG         VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '住所使用フラグ',
    WS00_SIMEI_SIYO_FLAG          VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '氏名使用フラグ',
    WS00_AG_SIYO_FLAG             VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '代理店使用フラグ',
    WS00_TANTOTEN_SIYO_FLAG       VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '担当店使用フラグ',
    WS00_PREM_SYU_SIYO_FLAG       VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '保険料収使用フラグ',
    WS00_KYOHO_UMU_SIYO_FLAG      VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '共同保険有無使用フラグ',
    WS00_TEIKEI_CC_KYOHO_NASI     VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '提携CC共保なし',
    WS00_TEIKEI_CC_KYOHO_ARI      VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '提携CC共保あり',
    WS00_FILLER_01                VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '予備',
    WS00_KYU_YAKKAN_FLAG          VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '旧約款フラグ',
    WS00_KEI_TEL_NO               VARCHAR(20)  NOT NULL DEFAULT '' COMMENT '契約者電話番号',
    WS00_ZISIN_KEIZOKU_FLAG       VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '地震継続フラグ',
    WS00_KEIYAKU_SYURUI           VARCHAR(5)   NOT NULL DEFAULT '' COMMENT '契約種類',
    WS00_HIKIUKE_KAISYA_FLG       VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '引受会社フラグ',
    WS00_TOSHIBA_FLAG             VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '東芝フラグ',
    WS00_SAIKOHU_TEISEI_FLAG      VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '【追加】 再交付訂正フラグ',
    WS00_UTUSI_NOMI_SAI_KOHU_FLAG VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '【追加】 写しのみ再交付フラグ',
    WS00_SAIKOHU_HUYO_FLAG        VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '【追加】 再交付不要フラグ',
    WS00_FILLER_02                VARCHAR(13)  NOT NULL DEFAULT '' COMMENT '【変更】 予備（16→13バイト）',
    WS01_FILLER_01                VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '予備',
    WS01_GROUP_ID                 VARCHAR(3)   NOT NULL DEFAULT '' COMMENT 'グループID',
    WS01_ATUKAI_YY_R              INT          NOT NULL DEFAULT 0  COMMENT '扱日（年）',
    WS01_ATUKAI_MM_R              INT          NOT NULL DEFAULT 0  COMMENT '扱日（月）',
    WS01_ATUKAI_DD_R              INT          NOT NULL DEFAULT 0  COMMENT '扱日（日）',
    WS01_T_RENBAN                 VARCHAR(6)   NOT NULL DEFAULT '' COMMENT '連番',
    WS01_SYOKEN_RUN_KAIME         VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '証券ラン回数',
    WS01_SY_SOHU_KUBUN            VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '証券送付区分',
    WS01_TENPU_SYORUI             VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '添付書類',
    WS01_SY_UTUSI_MAISU           VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '証券写し枚数',
    WS01_ZIKO_REN_MEI             VARCHAR(15)  NOT NULL DEFAULT '' COMMENT '事故連絡先名',
    WS01_ZIKO_REN_TEL             VARCHAR(15)  NOT NULL DEFAULT '' COMMENT '事故連絡先電話番号',
    WS01_TOSYA_TAN_MEI            VARCHAR(15)  NOT NULL DEFAULT '' COMMENT '当社担当者名',
    WS01_T_T_CODE_1               VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '担当者コード1',
    WS01_T_T_CODE_2               VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '担当者コード2',
    WS01_EIGYO_TEL                VARCHAR(15)  NOT NULL DEFAULT '' COMMENT '営業用電話番号',
    WS01_AG_NAME                  VARCHAR(15)  NOT NULL DEFAULT '' COMMENT '代理店名',
    WS01_KEIZYO_AG_CODE           VARCHAR(4)   NOT NULL DEFAULT '' COMMENT '計上代理店コード',
    WS01_AG_TEL                   VARCHAR(15)  NOT NULL DEFAULT '' COMMENT '代理店電話番号',
    WS01_FILLER_02                VARCHAR(6)   NOT NULL DEFAULT '' COMMENT '予備',
    WS01_KO_KAISYA_FLAG           VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '子会社フラグ',
    WS01_KO_BU_TAN_CODE           VARCHAR(5)   NOT NULL DEFAULT '' COMMENT '公社部担コード',
    WS01_RYOSYU_YY                VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '領収（年）',
    WS01_RYOSYU_MM                VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '領収（月）',
    WS01_RYOSYU_DD                VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '領収（日）',
    WS01_SOKYU_KEIYAKU_FLAG       VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '遡及契約フラグ',
    WS01_KEIZYO_SIN_AG_CODE_5     VARCHAR(5)   NOT NULL DEFAULT '' COMMENT '計上新代理店コード(5桁)',
    WS01_KEIZYO_SIN_AG_CODE_3     VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '計上新代理店コード(3桁)',
    WS02_FILLER_01                VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '予備',
    WS02_GROUP_ID                 VARCHAR(3)   NOT NULL DEFAULT '' COMMENT 'グループID',
    WS02_PN_SYOBAN1               VARCHAR(15)  NOT NULL DEFAULT '' COMMENT '証券番号 (SortKey-1)',
    WS02_PN_EDABAN                VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '証券番号枝番 (SortKey-2)',
    WS02_AG_SEI_NO                BIGINT       NOT NULL DEFAULT 0  COMMENT '代理店整理番号',
    WS02_KEIYAKU_YY_R             INT          NOT NULL DEFAULT 0  COMMENT '契約日（年）',
    WS02_KEIYAKU_MM_R             INT          NOT NULL DEFAULT 0  COMMENT '契約日（月）',
    WS02_KEIYAKU_DD_R             INT          NOT NULL DEFAULT 0  COMMENT '契約日（日）',
    WS02_SYU_SIKI_YY_R            INT          NOT NULL DEFAULT 0  COMMENT '主契約始期（年）',
    WS02_SYU_SIKI_MM_R            INT          NOT NULL DEFAULT 0  COMMENT '主契約始期（月）',
    WS02_SYU_SIKI_DD_R            INT          NOT NULL DEFAULT 0  COMMENT '主契約始期（日）',
    WS02_SYU_SIKI_AM_PM_R         INT          NOT NULL DEFAULT 0  COMMENT '主契約始期午前・午後表示',
    WS02_SYU_SIKI_HH_R            INT          NOT NULL DEFAULT 0  COMMENT '主契約始期時間',
    WS02_SYU_SYUKI_YY_R           INT          NOT NULL DEFAULT 0  COMMENT '主契約終期（年）',
    WS02_SYU_SYUKI_MM_R           INT          NOT NULL DEFAULT 0  COMMENT '主契約終期（月）',
    WS02_SYU_SYUKI_DD_R           INT          NOT NULL DEFAULT 0  COMMENT '主契約終期（日）',
    WS02_SYU_SYUKI_AM_PM_R        INT          NOT NULL DEFAULT 0  COMMENT '主契約終期午前・午後表示',
    WS02_SYU_SYUKI_HH_R           INT          NOT NULL DEFAULT 0  COMMENT '主契約終期時間',
    WS02_SYU_KIKAN_YY_R           INT          NOT NULL DEFAULT 0  COMMENT '保険期間年',
    WS02_SYU_KIKAN_MD_R           INT          NOT NULL DEFAULT 0  COMMENT '保険期間月日',
    WS02_SYU_KIKAN_MDF            VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '期間区分フラグ',
    WS02_T_OLD_HARAIKOMI_HOHO_R   INT          NOT NULL DEFAULT 0  COMMENT '払込方法',
    WS02_HARAI_KAISU_R            INT          NOT NULL DEFAULT 0  COMMENT '払込回数',
    WS02_K_HURIKAE_UMU            VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '口座振替有無',
    WS02_OGUTI_HARAI_KANKAKU_R    INT          NOT NULL DEFAULT 0  COMMENT '払込間隔',
    WS02_HARAI_DD_R               INT          NOT NULL DEFAULT 0  COMMENT '払込日',
    WS02_KEIYAKU_TBL_SYURUI_1     VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '契約テーブル保険種類（1）',
    WS02_KEIYAKU_TBL_SYURUI_2     VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '契約テーブル保険種類（2）',
    WS02_KEIYAKU_TBL_SYURUI_3     VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '契約テーブル保険種類（3）',
    WS02_KEIYAKU_TBL_SYURUI_4     VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '契約テーブル保険種類（4）',
    WS02_KEIYAKU_TBL_SYURUI_5     VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '契約テーブル保険種類（5）',
    WS02_PREM_KUBUN_R             INT          NOT NULL DEFAULT 0  COMMENT '区分',
    WS02_GOKEI_PREM_R             BIGINT       NOT NULL DEFAULT 0  COMMENT '合計保険料',
    WS02_NENGAKU_PREM_R           BIGINT       NOT NULL DEFAULT 0  COMMENT '年額保険料',
    WS02_SYOKAI_PREM_R            BIGINT       NOT NULL DEFAULT 0  COMMENT '初回保険料',
    WS02_TBL_BUN_PREM2_R          BIGINT       NOT NULL DEFAULT 0  COMMENT '2回目以降保険料',
    WS02_H_YUYO_YY_R              INT          NOT NULL DEFAULT 0  COMMENT '一時払込猶予払込期日(年)',
    WS02_H_YUYO_MM_R              INT          NOT NULL DEFAULT 0  COMMENT '一時払込猶予払込期日(月)',
    WS02_H_YUYO_DD_R              INT          NOT NULL DEFAULT 0  COMMENT '一時払込猶予払込期日(日)',
    WS02_H_KIZITU_1_YY_R          INT          NOT NULL DEFAULT 0  COMMENT '第一回 払込期日(年)',
    WS02_H_KIZITU_1_MM_R          INT          NOT NULL DEFAULT 0  COMMENT '第一回 払込期日(月)',
    WS02_H_KIZITU_1_DD_R          INT          NOT NULL DEFAULT 0  COMMENT '第一回 払込期日(日)',
    WS02_H_KIZITU_2_YY_R          INT          NOT NULL DEFAULT 0  COMMENT '第二回 払込期日(年)',
    WS02_H_KIZITU_2_MM_R          INT          NOT NULL DEFAULT 0  COMMENT '第二回 払込期日(月)',
    WS02_H_KIZITU_2_DD_R          INT          NOT NULL DEFAULT 0  COMMENT '第二回 払込期日(日)',
    WS02_DAN_HIHOKENZYA_SU_R      INT          NOT NULL DEFAULT 0  COMMENT '被保険者数',
    WS02_KEIYAKU_HOSIKI           VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '契約方式',
    WS02_CREDIT_TOKUYAKU          VARCHAR(1)   NOT NULL DEFAULT '' COMMENT 'クレジット特約',
    WS02_KEIZOKU_KH_TOKUYAKU      VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '継続口座振替特約',
    WS02_F_ZISIN_HOKEN_ID         VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '地震保険ID',
    WS02_KEIZOKU_CYCLE            VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '継続サイクル',
    WS03_GROUP_ID                 VARCHAR(3)   NOT NULL DEFAULT '' COMMENT 'グループID',
    WS03_FILLER_01                VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '予備',
    WS03_KEI_YU_SYUBAN_R          INT          NOT NULL DEFAULT 0  COMMENT '郵便番号主番',
    WS03_HAIHUN                   VARCHAR(1)   NOT NULL DEFAULT '' COMMENT 'ハイフン',
    WS03_KEI_YU_EDABAN_R          INT          NOT NULL DEFAULT 0  COMMENT '郵便番号枝番',
    WS03_TBL_KEI_ZYUSYO_1         VARCHAR(22)  NOT NULL DEFAULT '' COMMENT '契約者住所(1)',
    WS03_TBL_KEI_ZYUSYO_2         VARCHAR(22)  NOT NULL DEFAULT '' COMMENT '契約者住所(2)',
    WS03_TBL_KEI_ZYUSYO_3         VARCHAR(22)  NOT NULL DEFAULT '' COMMENT '契約者住所(3)',
    WS03_TBL_KEI_SIMEI_1          VARCHAR(22)  NOT NULL DEFAULT '' COMMENT '契約者氏名(1)',
    WS03_TBL_KEI_SIMEI_2          VARCHAR(22)  NOT NULL DEFAULT '' COMMENT '契約者氏名(2)',
    WS03_TBL_KEI_SIMEI_3          VARCHAR(22)  NOT NULL DEFAULT '' COMMENT '契約者氏名(3)',
    WS03_KEI_KUBUN                VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '契約者区分',
    WS03_TA_SEIBETU               VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '性別',
    WS03_FILLER_02                VARCHAR(4)   NOT NULL DEFAULT '' COMMENT '予備',
    WS04_FILLER_01                VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '予備',
    WS04_GROUP_ID                 VARCHAR(3)   NOT NULL DEFAULT '' COMMENT 'グループID',
    WS04_ZYUSYO_KANZI_1           VARCHAR(30)  NOT NULL DEFAULT '' COMMENT '漢字住所1',
    WS04_ZYUSYO_KANZI_2           VARCHAR(30)  NOT NULL DEFAULT '' COMMENT '漢字住所2',
    WS04_ZYUSYO_KANZI_3           VARCHAR(30)  NOT NULL DEFAULT '' COMMENT '漢字住所3',
    WS04_SIMEI_KANZI_1            VARCHAR(30)  NOT NULL DEFAULT '' COMMENT '漢字氏名1',
    WS04_SIMEI_KANZI_2            VARCHAR(30)  NOT NULL DEFAULT '' COMMENT '漢字氏名2',
    WS04_SIMEI_KANZI_3            VARCHAR(30)  NOT NULL DEFAULT '' COMMENT '漢字氏名3',
    WS04_BU_TAN_MEI_KANZI         VARCHAR(30)  NOT NULL DEFAULT '' COMMENT '漢字部担名',
    WS04_AG_NAME_KANZI            VARCHAR(30)  NOT NULL DEFAULT '' COMMENT '漢字代理店名',
    WS04_FILLER_02                VARCHAR(4)   NOT NULL DEFAULT '' COMMENT '予備',
    WS05_FILLER_01                VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '予備',
    WS05_GROUP_ID                 VARCHAR(3)   NOT NULL DEFAULT '' COMMENT 'グループID',
    WS05_FILLER_02                VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '予備',
    WS05_FILLER_03                VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '予備',
    WS05_TBL_K_KAISYA_CODE_1      VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(1)',
    WS05_TBL_K_KYOHO_WARIAI_R_1   INT          NOT NULL DEFAULT 0  COMMENT '共保割合(1)',
    WS05_TBL_K_KAISYA_CODE_2      VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(2)',
    WS05_TBL_K_KYOHO_WARIAI_R_2   INT          NOT NULL DEFAULT 0  COMMENT '共保割合(2)',
    WS05_TBL_K_KAISYA_CODE_3      VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(3)',
    WS05_TBL_K_KYOHO_WARIAI_R_3   INT          NOT NULL DEFAULT 0  COMMENT '共保割合(3)',
    WS05_TBL_K_KAISYA_CODE_4      VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(4)',
    WS05_TBL_K_KYOHO_WARIAI_R_4   INT          NOT NULL DEFAULT 0  COMMENT '共保割合(4)',
    WS05_TBL_K_KAISYA_CODE_5      VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(5)',
    WS05_TBL_K_KYOHO_WARIAI_R_5   INT          NOT NULL DEFAULT 0  COMMENT '共保割合(5)',
    WS05_TBL_K_KAISYA_CODE_6      VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(6)',
    WS05_TBL_K_KYOHO_WARIAI_R_6   INT          NOT NULL DEFAULT 0  COMMENT '共保割合(6)',
    WS05_TBL_K_KAISYA_CODE_7      VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(7)',
    WS05_TBL_K_KYOHO_WARIAI_R_7   INT          NOT NULL DEFAULT 0  COMMENT '共保割合(7)',
    WS05_TBL_K_KAISYA_CODE_8      VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(8)',
    WS05_TBL_K_KYOHO_WARIAI_R_8   INT          NOT NULL DEFAULT 0  COMMENT '共保割合(8)',
    WS05_TBL_K_KAISYA_CODE_9      VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(9)',
    WS05_TBL_K_KYOHO_WARIAI_R_9   INT          NOT NULL DEFAULT 0  COMMENT '共保割合(9)',
    WS05_TBL_K_KAISYA_CODE_10     VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '共保会社コード(10)',
    WS05_TBL_K_KYOHO_WARIAI_R_10  INT          NOT NULL DEFAULT 0  COMMENT '共保割合(10)',
    WS05_FILLER_04                VARCHAR(5)   NOT NULL DEFAULT '' COMMENT '予備',
    WS05_EIGYOSYO_CODE            VARCHAR(5)   NOT NULL DEFAULT '' COMMENT '営業所コード',
    WS05_EIGYOSYO_MEI             VARCHAR(7)   NOT NULL DEFAULT '' COMMENT '営業所名',
    WS05_SYAIN_CODE               VARCHAR(7)   NOT NULL DEFAULT '' COMMENT '社員コード',
    WS05_SYAIN_MEI                VARCHAR(8)   NOT NULL DEFAULT '' COMMENT '社員名',
    WS06_FILLER_01                VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '予備',
    WS06_GROUP_ID                 VARCHAR(3)   NOT NULL DEFAULT '' COMMENT 'グループID',
    WS06_TBL_IDO_NAIYO_1          VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動内容(1)',
    WS06_TBL_IDO_NAIYO_2          VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動内容(2)',
    WS06_TBL_IDO_NAIYO_3          VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動内容(3)',
    WS06_TBL_IDO_NAIYO_4          VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動内容(4)',
    WS06_TBL_IDO_NAIYO_5          VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動内容(5)',
    WS06_SYONINBI_YY              VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '承認日（年）',
    WS06_SYONINBI_MM              VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '承認日（月）',
    WS06_SYONINBI_DD              VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '承認日（日）',
    WS06_IHK_S_SI_YY              VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動始期（年）',
    WS06_IHK_S_SI_MM              VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動始期（月）',
    WS06_IHK_S_SI_DD              VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動始期（日）',
    WS06_IHK_S_SI_AP              VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '異動始期（午前/午後）',
    WS06_IHK_S_SI_TIME            VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動始期（時刻）',
    WS06_IHK_S_SYU_YY             VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動終期（年）',
    WS06_IHK_S_SYU_MM             VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動終期（月）',
    WS06_IHK_S_SYU_DD             VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動終期（日）',
    WS06_IHK_S_SYU_AP             VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '異動終期（午前/午後）',
    WS06_IHK_S_SYU_TIME           VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動終期（時刻）',
    WS06_IHK_S_KI_YY              VARCHAR(2)   NOT NULL DEFAULT '' COMMENT '異動期間（年）',
    WS06_IHK_S_KI_MD              VARCHAR(3)   NOT NULL DEFAULT '' COMMENT '異動期間（月/日）',
    WS06_IHK_S_KI_MDF             VARCHAR(1)   NOT NULL DEFAULT '' COMMENT '異動期間フラグ',
    WS06_SOKU_SEISAN_GOKEI        BIGINT       NOT NULL DEFAULT 0  COMMENT '即時精算合計',
    WS06_SOKU_SEISAN_GOKEI_2      BIGINT       NOT NULL DEFAULT 0  COMMENT '即時精算合計2',
    WS06_K_MI_PREM_GOKEI          BIGINT       NOT NULL DEFAULT 0  COMMENT '未経過保険料合計',
    WS06_KAI_SI_ZUMI_NEN_KAIME    VARCHAR(5)   NOT NULL DEFAULT '' COMMENT '回収済年回数',
    WS06_KAI_SI_ZUMI_NEN_KAIME_2  VARCHAR(5)   NOT NULL DEFAULT '' COMMENT '回収済年回数2',
    WS06_FILLER_02                VARCHAR(23)  NOT NULL DEFAULT '' COMMENT '予備',
    created_at                    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'データ作成日時',
    updated_at                    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'データ更新日時',
    PRIMARY KEY (id),
    INDEX idx_securities_sortkey (WS02_PN_SYOBAN1, WS02_PN_EDABAN),
    INDEX idx_securities_syori_key (WS00_SYORI_KEY)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='securities 証券・契約ワークステーション明細テーブル';







USE insurance_security;

-- ========================================================
-- securities テーブルテストデータ登録スクリプト
-- 21の種目コードを網羅、各種目ごとに2件のテストデータを生成（計42件）
-- 採番ルール変更:
--   証券番号 (WS02_PN_SYOBAN1): P001 〜 P042 順次採番
--   枝番 (WS02_PN_EDABAN): 空文字 ('')
-- ========================================================

INSERT INTO securities (
WS00_SINKI_IDO_KUBUN,
WS00_SYUMOKU_CODE,
WS00_HOKEN_SYURUI,
WS00_SYORI_KEY,
WS00_KEI_TEL_NO,
WS00_KEIYAKU_SYURUI,
WS01_GROUP_ID,
WS01_ATUKAI_YY_R,
WS01_ATUKAI_MM_R,
WS01_ATUKAI_DD_R,
WS01_T_RENBAN,
WS01_AG_NAME,
WS01_KEIZYO_AG_CODE,
WS02_PN_SYOBAN1,
WS02_PN_EDABAN,
WS02_AG_SEI_NO,
WS02_KEIYAKU_YY_R,
WS02_KEIYAKU_MM_R,
WS02_KEIYAKU_DD_R,
WS02_SYU_SIKI_YY_R,
WS02_SYU_SIKI_MM_R,
WS02_SYU_SIKI_DD_R,
WS02_SYU_SYUKI_YY_R,
WS02_SYU_SYUKI_MM_R,
WS02_SYU_SYUKI_DD_R,
WS02_SYU_KIKAN_YY_R,
WS02_GOKEI_PREM_R,
WS02_NENGAKU_PREM_R,
WS02_SYOKAI_PREM_R,
WS03_TBL_KEI_SIMEI_1,
WS03_TBL_KEI_ZYUSYO_1,
WS04_SIMEI_KANZI_1,
WS04_ZYUSYO_KANZI_1
) VALUES
-- 種目コード: 10
('1', '10', '01', 'KEY20261110001', '03-3344-5501', 'K001', 'G01', 26, 11, 10, '000001', '東京中央代理店', 'A010', 'P001', '', 100000000000001, 26, 11, 10, 26, 11, 10, 27, 11, 10, 1, 125000, 125000, 125000, 'ヤマダ タロウ', 'トウキョウトシンジュクク', '山田 太郎', '東京都新宿区西新宿1-1'),
('1', '10', '02', 'KEY20261110002', '03-3344-5502', 'K001', 'G01', 26, 11, 11, '000002', '東京中央代理店', 'A010', 'P002', '', 100000000000002, 26, 11, 11, 26, 11, 11, 27, 11, 11, 1, 88000, 88000, 88000, 'サトウ ハナコ', 'トウキョウトシブヤク', '佐藤 花子', '東京都渋谷区道玄坂2-2'),

-- 種目コード: 51
('1', '51', '01', 'KEY20261151001', '045-223-1101', 'K002', 'G02', 26, 11, 12, '000003', '横浜ベイ代理店', 'A051', 'P003', '', 100000000000003, 26, 11, 12, 26, 11, 12, 28, 11, 12, 2, 240000, 120000, 120000, 'スズキ イチロウ', 'カナガワケンヨコハマシ', '鈴木 一郎', '神奈川県横浜市中区本町1-3'),
('2', '51', '02', 'KEY20261151002', '045-223-1102', 'K002', 'G02', 26, 11, 13, '000004', '横浜ベイ代理店', 'A051', 'P004', '', 100000000000004, 26, 11, 13, 26, 11, 13, 27, 11, 13, 1, 95000, 95000, 95000, 'タナカ ジロウ', 'カナガワケンカワサキシ', '田中 次郎', '神奈川県川崎市川崎区砂子1-4'),

-- 種目コード: 60
('1', '60', '01', 'KEY20261160001', '06-6201-3301', 'K003', 'G03', 26, 11, 14, '000005', '大阪堂島代理店', 'A060', 'P005', '', 100000000000005, 26, 11, 14, 26, 11, 14, 27, 11, 14, 1, 310000, 310000, 310000, 'ワタナベ ケン', 'オオサカフオオサカシ', '渡辺 健', '大阪府大阪市北区堂島1-5'),
('1', '60', '02', 'KEY20261160002', '06-6201-3302', 'K003', 'G03', 26, 11, 15, '000006', '大阪堂島代理店', 'A060', 'P006', '', 100000000000006, 26, 11, 15, 26, 11, 15, 27, 11, 15, 1, 175000, 175000, 175000, 'イトウ ユウコ', 'オオサカフサカイシ', '伊藤 裕子', '大阪府堺市堺区南花田町1-6'),

-- 種目コード: 71
('1', '71', '01', 'KEY20261171001', '052-581-4401', 'K004', 'G04', 26, 11, 16, '000007', '名古屋名駅代理店', 'A071', 'P007', '', 100000000000007, 26, 11, 16, 26, 11, 16, 29, 11, 16, 3, 450000, 150000, 150000, 'コバヤシ マコト', 'アイチケンナゴヤシ', '小林 誠', '愛知県名古屋市中村区名駅3-7'),
('1', '71', '02', 'KEY20261171002', '052-581-4402', 'K004', 'G04', 26, 11, 17, '000008', '名古屋名駅代理店', 'A071', 'P008', '', 100000000000008, 26, 11, 17, 26, 11, 17, 27, 11, 17, 1, 62000, 62000, 62000, 'カトウ ミサキ', 'アイチケンイチノミヤシ', '加藤 美咲', '愛知県一宮市栄3-8'),

-- 種目コード: 72
('1', '72', '01', 'KEY20261172001', '092-711-5501', 'K005', 'G05', 26, 11, 18, '000009', '福岡天神代理店', 'A072', 'P009', '', 100000000000009, 26, 11, 18, 26, 11, 18, 27, 11, 18, 1, 180000, 180000, 180000, 'ヨシダ シュン', 'フクオカケンフクオカシ', '吉田 俊', '福岡県福岡市中央区天神1-9'),
('2', '72', '02', 'KEY20261172002', '092-711-5502', 'K005', 'G05', 26, 11, 19, '000010', '福岡天神代理店', 'A072', 'P010', '', 100000000000010, 26, 11, 19, 26, 11, 19, 27, 11, 19, 1, 110000, 110000, 110000, 'ヤマモト サオリ', 'フクオカケンクルメシ', '山本 沙織', '福岡県久留米市東町1-10'),

-- 種目コード: 73
('1', '73', '01', 'KEY20261173001', '011-231-6601', 'K006', 'G06', 26, 11, 20, '000011', '札幌大通代理店', 'A073', 'P011', '', 100000000000011, 26, 11, 20, 26, 11, 20, 27, 11, 20, 1, 205000, 205000, 205000, 'ササキ ダイスケ', 'ホッカイドウサッポロシ', '佐々木 大介', '北海道札幌市中央区大通西4-11'),
('1', '73', '02', 'KEY20261173002', '011-231-6602', 'K006', 'G06', 26, 11, 21, '000012', '札幌大通代理店', 'A073', 'P012', '', 100000000000012, 26, 11, 21, 26, 11, 21, 27, 11, 21, 1, 98000, 98000, 98000, 'ナカムラ ユミ', 'ホッカイドウアサヒカワシ', '中村 由美', '北海道旭川市一条通8-12'),

-- 種目コード: 74
('1', '74', '01', 'KEY20261174001', '022-261-7701', 'K007', 'G07', 26, 11, 22, '000013', '仙台青葉代理店', 'A074', 'P013', '', 100000000000013, 26, 11, 22, 26, 11, 22, 27, 11, 22, 1, 134000, 134000, 134000, 'ヤマグチ タカシ', 'ミヤギケンセンダイシ', '山口 孝', '宮城県仙台市青葉区一番町2-13'),
('1', '74', '02', 'KEY20261174002', '022-261-7702', 'K007', 'G07', 26, 11, 23, '000014', '仙台青葉代理店', 'A074', 'P014', '', 100000000000014, 26, 11, 23, 26, 11, 23, 28, 11, 23, 2, 270000, 135000, 135000, 'サイトウ エミ', 'ミヤギケンイシノマキシ', '斉藤 恵美', '宮城県石巻市中央1-14'),

-- 種目コード: 75
('1', '75', '01', 'KEY20261175001', '082-241-8801', 'K008', 'G08', 26, 11, 24, '000015', '広島八丁堀代理店', 'A075', 'P015', '', 100000000000015, 26, 11, 24, 26, 11, 24, 27, 11, 24, 1, 160000, 160000, 160000, 'マツモト シンイチ', 'ヒロシマケンヒロシマシ', '松本 慎一', '広島県広島市中区八丁堀3-15'),
('2', '75', '02', 'KEY20261175002', '082-241-8802', 'K008', 'G08', 26, 11, 25, '000016', '広島八丁堀代理店', 'A075', 'P016', '', 100000000000016, 26, 11, 25, 26, 11, 25, 27, 11, 25, 1, 75000, 75000, 75000, 'イノウエ マイ', 'ヒロシマケンクレシ', '井上 舞', '広島県呉市中通2-16'),

-- 種目コード: 76
('1', '76', '01', 'KEY20261176001', '078-331-9901', 'K009', 'G09', 26, 11, 26, '000017', '神戸三宮代理店', 'A076', 'P017', '', 100000000000017, 26, 11, 26, 26, 11, 26, 27, 11, 26, 1, 220000, 220000, 220000, 'キムラ コウジ', 'ヒョウゴケンコウベシ', '木村 浩二', '兵庫県神戸市中央区三宮町1-17'),
('1', '76', '02', 'KEY20261176002', '078-331-9902', 'K009', 'G09', 26, 11, 27, '000018', '神戸三宮代理店', 'A076', 'P018', '', 100000000000018, 26, 11, 27, 26, 11, 27, 27, 11, 27, 1, 140000, 140000, 140000, 'ハヤシ アヤカ', 'ヒョウゴケンヒメジシ', '林 彩香', '兵庫県姫路市駅前町1-18'),

-- 種目コード: 77
('1', '77', '01', 'KEY20261177001', '075-221-1101', 'K010', 'G10', 26, 11, 28, '000019', '京都四条代理店', 'A077', 'P019', '', 100000000000019, 26, 11, 28, 26, 11, 28, 27, 11, 28, 1, 195000, 195000, 195000, 'シミズ ナオキ', 'キョウトフキョウトシ', '清水 直樹', '京都府京都市中京区烏丸通四条上ル1-19'),
('1', '77', '02', 'KEY20261177002', '075-221-1102', 'K010', 'G10', 26, 11, 29, '000020', '京都四条代理店', 'A077', 'P020', '', 100000000000020, 26, 11, 29, 26, 11, 29, 27, 11, 29, 1, 85000, 85000, 85000, 'モリ リカ', 'キョウトフウジシ', '森 里香', '京都府宇治市広野町1-20'),

-- 種目コード: 78
('1', '78', '01', 'KEY20261178001', '048-641-2201', 'K011', 'G11', 26, 11, 30, '000021', '埼玉大宮代理店', 'A078', 'P021', '', 100000000000021, 26, 11, 30, 26, 11, 30, 27, 11, 30, 1, 150000, 150000, 150000, 'アベ ヒロシ', 'サイタマケンサイタマシ', '阿部 寛', '埼玉県さいたま市大宮区桜木町1-21'),
('2', '78', '02', 'KEY20261178002', '048-641-2202', 'K011', 'G11', 26, 12, 01, '000022', '埼玉大宮代理店', 'A078', 'P022', '', 100000000000022, 26, 12, 01, 26, 12, 01, 27, 12, 01, 1, 68000, 68000, 68000, 'イケダ カナ', 'サイタマケンカワゴエシ', '池田 佳奈', '埼玉県川越市脇田町1-22'),

-- 種目コード: 79
('1', '79', '01', 'KEY20261179001', '043-245-3301', 'K012', 'G12', 26, 12, 02, '000023', '千葉中央代理店', 'A079', 'P023', '', 100000000000023, 26, 12, 02, 26, 12, 02, 27, 12, 02, 1, 185000, 185000, 185000, 'ハシモト リュウ', 'チバケンチバシ', '橋本 竜', '千葉県千葉市中央区富士見2-23'),
('1', '79', '02', 'KEY20261179002', '043-245-3302', 'K012', 'G12', 26, 12, 03, '000024', '千葉中央代理店', 'A079', 'P024', '', 100000000000024, 26, 12, 03, 26, 12, 03, 27, 12, 03, 1, 115000, 115000, 115000, 'ヤマザキ ミホ', 'チバケンフナバシシ', '山崎 美穂', '千葉県船橋市本町1-24'),

-- 種目コード: 81
('1', '81', '01', 'KEY20261181001', '025-241-4401', 'K013', 'G13', 26, 12, 04, '000025', '新潟万代代理店', 'A081', 'P025', '', 100000000000025, 26, 12, 04, 26, 12, 04, 27, 12, 04, 1, 230000, 230000, 230000, 'イシカワ リョウ', 'ニイガタケンニイガタシ', '石川 遼', '新潟県新潟市中央区万代1-25'),
('1', '81', '02', 'KEY20261181002', '025-241-4402', 'K013', 'G13', 26, 12, 05, '000026', '新潟万代代理店', 'A081', 'P026', '', 100000000000026, 26, 12, 05, 26, 12, 05, 27, 12, 05, 1, 92000, 92000, 92000, 'ナカジマ シホ', 'ニイガタケンナガオカシ', '中島 志保', '新潟県長岡市大手通2-26'),

-- 種目コード: 82
('1', '82', '01', 'KEY20261182001', '076-260-5501', 'K014', 'G14', 26, 12, 06, '000027', '金沢兼六代理店', 'A082', 'P027', '', 100000000000027, 26, 12, 06, 26, 12, 06, 27, 12, 06, 1, 170000, 170000, 170000, 'マエダ トシヒロ', 'イシカワケンカナザワシ', '前田 俊弘', '石川県金沢市兼六町1-27'),
('2', '82', '02', 'KEY20261182002', '076-260-5502', 'K014', 'G14', 26, 12, 07, '000028', '金沢兼六代理店', 'A082', 'P028', '', 100000000000028, 26, 12, 07, 26, 12, 07, 27, 12, 07, 1, 78000, 78000, 78000, 'フジタ チハル', 'イシカワケンコマツシ', '藤田 千春', '石川県小松市小馬出町1-28'),

-- 種目コード: 83
('1', '83', '01', 'KEY20261183001', '054-251-6601', 'K015', 'G15', 26, 12, 08, '000029', '静岡葵代理店', 'A083', 'P029', '', 100000000000029, 26, 12, 08, 26, 12, 08, 27, 12, 08, 1, 145000, 145000, 145000, 'ゴトウ カズキ', 'シズオカケンシズオカシ', '後藤 一樹', '静岡県静岡市葵区追手町5-29'),
('1', '83', '02', 'KEY20261183002', '054-251-6602', 'K015', 'G15', 26, 12, 09, '000030', '静岡葵代理店', 'A083', 'P030', '', 100000000000030, 26, 12, 09, 26, 12, 09, 27, 12, 09, 1, 89000, 89000, 89000, 'オガワ アキ', 'シズオカケンハママツシ', '小川 亜紀', '静岡県浜松市中央区鍛冶町1-30'),

-- 種目コード: 84
('1', '84', '01', 'KEY20261184001', '086-221-7701', 'K016', 'G16', 26, 12, 10, '000031', '岡山後楽代理店', 'A084', 'P031', '', 100000000000031, 26, 12, 10, 26, 12, 10, 27, 12, 10, 1, 190000, 190000, 190000, 'ムラカミ タツヤ', 'オカヤマケンオカヤマシ', '村上 達也', '岡山県岡山市北区表町1-31'),
('1', '84', '02', 'KEY20261184002', '086-221-7702', 'K016', 'G16', 26, 12, 11, '000032', '岡山後楽代理店', 'A084', 'P032', '', 100000000000032, 26, 12, 11, 26, 12, 11, 27, 12, 11, 1, 105000, 105000, 105000, 'エンドウ ユカ', 'オカヤマケンクラシキシ', '遠藤 由香', '岡山県倉敷市阿知2-32'),

-- 種目コード: 85
('1', '85', '01', 'KEY20261185001', '087-821-8801', 'K017', 'G17', 26, 12, 12, '000033', '高松栗林代理店', 'A085', 'P033', '', 100000000000033, 26, 12, 12, 26, 12, 12, 27, 12, 12, 1, 160000, 160000, 160000, 'アオキ ユウタ', 'カガワケンタカマツシ', '青木 勇太', '香川県高松市番町1-33'),
('2', '85', '02', 'KEY20261185002', '087-821-8802', 'K017', 'G17', 26, 12, 13, '000034', '高松栗林代理店', 'A085', 'P034', '', 100000000000034, 26, 12, 13, 26, 12, 13, 27, 12, 13, 1, 82000, 82000, 82000, 'サカモト マユ', 'カガワケンマルガメシ', '坂本 真由', '香川県丸亀市大手町2-34'),

-- 種目コード: 86
('1', '86', '01', 'KEY20261186001', '096-351-9901', 'K018', 'G18', 26, 12, 14, '000035', '熊本城下代理店', 'A086', 'P035', '', 100000000000035, 26, 12, 14, 26, 12, 14, 27, 12, 14, 1, 210000, 210000, 210000, 'フクダ コウイチ', 'クマモトケンクマモトシ', '福田 浩一', '熊本県熊本市中央区手取本町1-35'),
('1', '86', '02', 'KEY20261186002', '096-351-9902', 'K018', 'G18', 26, 12, 15, '000036', '熊本城下代理店', 'A086', 'P036', '', 100000000000036, 26, 12, 15, 26, 12, 15, 27, 12, 15, 1, 99000, 99000, 99000, 'ニシムラ レイコ', 'クマモトケンヤツシロシ', '西村 礼子', '熊本県八代市本町1-36'),

-- 種目コード: 87
('1', '87', '01', 'KEY20261187001', '099-221-1101', 'K019', 'G19', 26, 12, 16, '000037', '鹿児島天文館代理店', 'A087', 'P037', '', 100000000000037, 26, 12, 16, 26, 12, 16, 27, 12, 16, 1, 175000, 175000, 175000, 'ミウラ ソウタ', 'カゴシマケンカゴシマシ', '三浦 翔太', '鹿児島県鹿児島市天文館町1-37'),
('1', '87', '02', 'KEY20261187002', '099-221-1102', 'K019', 'G19', 26, 12, 17, '000038', '鹿児島天文館代理店', 'A087', 'P038', '', 100000000000038, 26, 12, 17, 26, 12, 17, 27, 12, 17, 1, 130000, 130000, 130000, 'オオシマ ナナ', 'カゴシマケンキリシマシ', '大島 奈々', '鹿児島県霧島市国分中央3-38'),

-- 種目コード: 89
('1', '89', '01', 'KEY20261189001', '098-861-2201', 'K020', 'G20', 26, 12, 18, '000039', '沖縄那覇代理店', 'A089', 'P039', '', 100000000000039, 26, 12, 18, 26, 12, 18, 27, 12, 18, 1, 155000, 155000, 155000, 'ヒガ カツヤ', 'オキナワケンナハシ', '比嘉 克也', '沖縄県那覇市久茂地1-39'),
('2', '89', '02', 'KEY20261189002', '098-861-2202', 'K020', 'G20', 26, 12, 19, '000040', '沖縄那覇代理店', 'A089', 'P040', '', 100000000000040, 26, 12, 19, 26, 12, 19, 27, 12, 19, 1, 91000, 91000, 91000, 'キンジョウ アイ', 'オキナワケンオキナワシ', '金城 愛', '沖縄県沖縄市中央1-40'),

-- 種目コード: 91
('1', '91', '01', 'KEY20261191001', '03-5555-8801', 'K021', 'G21', 26, 12, 20, '000041', '本社直販営業部', 'A091', 'P041', '', 100000000000041, 26, 12, 20, 26, 12, 20, 27, 12, 20, 1, 520000, 520000, 520000, 'トクガワ イエヤス', 'トウキョウトチヨダク', '徳川 家康', '東京都千代田区丸の内1-41'),
('1', '91', '02', 'KEY20261191002', '03-5555-8802', 'K021', 'G21', 26, 12, 21, '000042', '本社直販営業部', 'A091', 'P042', '', 100000000000042, 26, 12, 21, 26, 12, 21, 27, 12, 21, 1, 380000, 380000, 380000, 'オダ ノブナガ', 'トウキョウトチュウオウク', '織田 信長', '東京都中央区日本橋室町1-42');