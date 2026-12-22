// ==========================================================
// ★ 競走馬証券 専用ダミーデータ（201905～競走馬証券/static/js/testdata.js）
// ==========================================================
const FORM_DUMMY_DATA_MAP = {
  // 一覧の「N0998」に対応する詳細データ
  "N0998": {
    polNum: "N0998",
    txt1256: "N0998",
    refNum: "ディープインパクト号",
    applDateEra: "令和",
    applDateY: 8,
    applDateM: 7,
    applDateD: 25,
    postCd: "059-1433",
    contrAddr: "北海道勇払郡安平町早来源武２７５",
    contrNm: "ディープインパクト",
    insuredNm: "ディープインパクト",
    insPerStrtEra: "令和",
    insPerStrtY: 8,
    insPerStrtM: 8,
    insPerStrtD: 1,
    insPerStrtAMPM: "午後",
    insPerStrtTime: 4,
    insPerEndEra: "令和",
    insPerEndY: 9,
    insPerEndM: 8,
    insPerEndD: 1,
    insPerEndAMPM: "午後",
    insPerEndTime: 4,
    insPerY: 1,
    insPerM: 0,
    insPerD: 0,
    agyCd: "54321",
    agySubCd: "001",
    agyNm: "北海道サラブレッド保険代理店（株）",
    agyTEL: "011-222-3344",
    horseNm: "ディープインパクト",
    typ: "サラブレッド",
    sexStalFLG: true,
    sexMareFLG: false,
    sexGeldFLG: false,
    dOBEra: "令和",
    dOBY: 6,
    dOBM: 3,
    dOBD: 25,
    dOBDawnFull: "満",
    dOBAge: "2",
    prodArea: "北海道勇払郡早来町",
    regDateEra: "令和",
    regDateY: 6,
    regDateM: 10,
    regDateD: 12,
    regTypNum: "血統登録 24-01892",
    hairColor: "鹿毛",
    pedigreeFa: "サラブレッド",
    pedigreeFaHorseNm: "サンデーサイレンス",
    pedigreeMo: "サラブレッド",
    pedigreeMoHorseNm: "ウインドインハーヘア",
    feat: "星、右後白",
    purpUseCtrlHRFlat2YFLG: true,
    evalPurPrc: 70000000,
    purDateEra: "令和",
    purDateY: 8,
    purDateM: 7,
    purDateD: 10,
    evalDeclEvalAmt: 50000000,
    healthCond: "良  好",
    classLossRaceAbilCovFLG: true,
    basicInsAmt: 50000000,
    basicPrm: 1500000,
    lossRaceAbilCovInsAmt: 25000000,
    lossRaceAbilCovPrm: 600000,
    cmb1260: "確 定",
    totPrmDisp: 2100000,
    feedMgt: "日本国一円（栗東トレーニングセンター）",
    optClsFireLghtnCovFLG: true,
    optClsLegInfDisCovFLG: true,
    optClsLossRaceAbilCovFLG: true,
    optClsTerFLG: true,
    othPolDesc: "競走能力喪失担保特約付帯",
    rmk: "中央競馬２歳新馬戦出走予定",
    coInsFLG: true,
    prtFLG: true,
    txt1274: "2026-07-25",
    txt1269: "2026年度 秋季開催登録馬"
  },

  // 未定義の証券番号（N1001〜など）が選ばれたときの共通ベースデータ
  "DEFAULT": {
    applDateEra: "令和",
    applDateY: 7,
    applDateM: 8,
    applDateD: 1,
    postCd: "100-0001",
    contrAddr: "東京都千代田区千代田１－１",
    insPerStrtAMPM: "午後",
    insPerStrtTime: 4,
    insPerEndAMPM: "午後",
    insPerEndTime: 4,
    insPerY: 1,
    insPerM: 0,
    insPerD: 0,
    agyCd: "12345",
    agySubCd: "001",
    agyNm: "東京中央代理店",
    agyTEL: "03-1234-5678",
    typ: "サラブレッド",
    sexStalFLG: true,
    dOBEra: "令和",
    dOBY: 5,
    dOBM: 4,
    dOBD: 10,
    dOBDawnFull: "満",
    dOBAge: "3",
    prodArea: "北海道日高町",
    hairColor: "黒鹿毛",
    pedigreeFa: "サラブレッド",
    pedigreeFaHorseNm: "キタサンブラック",
    pedigreeMo: "サラブレッド",
    pedigreeMoHorseNm: "サンプルクイーン",
    healthCond: "良  好",
    basicInsAmt: 30000000,
    basicPrm: 900000,
    cmb1260: "確 定",
    feedMgt: "日本国一円",
    optClsFireLghtnCovFLG: true,
    optClsLegInfDisCovFLG: true,
    txt1274: "2025-08-10"
  }
};

(function mergeDummyDataImmediately() {
  const raw = localStorage.getItem("report_preview_data");
  const urlNo = new URLSearchParams(window.location.search).get("no") || "";

  let passedData = {};
  if (raw) {
    try {
      passedData = JSON.parse(raw);
    } catch (e) {}
  }

  // 入力画面からの差分ペイロード（__isDiffPayload）の場合はそのまま通す
  if (passedData && passedData.__isDiffPayload) return;

  // localStorage と URLパラメータ(?no=...) のどちらからでも証券番号を取得
  const polNum = passedData.polNum || passedData.no || urlNo;
  if (!polNum) return;

  const detailTemplate = FORM_DUMMY_DATA_MAP[polNum] || FORM_DUMMY_DATA_MAP["DEFAULT"] || {};
  const mergedData = {
    ...detailTemplate,
    ...passedData,
    polNum: polNum,
    txt1256: polNum,
    horseNm: detailTemplate.horseNm || passedData.contrNm || ""
  };

  localStorage.setItem("report_preview_data", JSON.stringify(mergedData));
})();

