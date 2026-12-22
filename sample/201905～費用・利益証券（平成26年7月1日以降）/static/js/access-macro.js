// ==========================================
// マクロファイルから生成されたJavaScript (Access互換レイヤー)
// ==========================================

window.OpenQuery = window.OpenQuery || async function(queryName) {
    console.log('[デモ動作] クエリ実行中:', queryName);
    // ローカルデモ用ウェイト（待ち画面スピナーの動作確認用。本番時は削除）
    await new Promise(resolve => setTimeout(resolve, 600));
    // TODO: [サーバ連携] バックエンドのクエリ実行APIを呼び出す
    // const res = await fetch('/api/query/' + encodeURIComponent(queryName), { method: 'POST' });
    // if (!res.ok) throw new Error('クエリ実行エラー: ' + queryName);
};

window.RunSQL = window.RunSQL || async function(sql) {
    console.log('[デモ動作] SQL実行スキップ:', sql);
    await new Promise(resolve => setTimeout(resolve, 400));
    // TODO: [サーバ連携] バックエンドのSQL実行APIを呼び出す
};

window.OpenReport = window.OpenReport || async function(reportName, whereCond) {
    console.log('[デモ動作] レポート出力:', reportName, whereCond);
    // TODO: [サーバ連携] PDF生成APIの呼び出しや帳票プレビュー画面を開く
};

window.AccessMacros = window.AccessMacros || {};

//M_１ページ目
window.AccessMacros['m1stPg'] = async function() {
    GoToControl('polNum');
};

//M_３ページ目
window.AccessMacros['m3rdPg'] = async function() {
    GoToControl('instPayLargeFLG');
};

//M_保険の目的反映
window.AccessMacros['mInsObjRefl'] = async function() {
    GoToControl('insObjAggr');
    RunCommand('190');
    GoToControl('insObjForPrt');
    RunCommand('191');
};

//M_印刷実行（仮印刷)
window.AccessMacros['mPrtExecProvPrt'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPolProvPrt」の帳票出力APIを呼び出し
    await OpenReport('rPolProvPrt', '');
    CloseWindow('rPolProvPrt');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//Autoexec
window.AccessMacros['autoexec'] = async function() {
    await OpenForm('fMainMenu');
    // [Access制御] Maximize (Webでは不要のためスキップ)
};

//M_印刷フラグリセット
window.AccessMacros['mPrtFlgReset'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtInstScr');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_削除フラグリセット
window.AccessMacros['mDelFlgReset'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fDelInstScr');
    // TODO: [サーバ連携] クエリ「qDelFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qDelFlgReset');
    // [Web化対応] クエリ「qDelFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fDelInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_印刷実行（証券＆控＆写）
window.AccessMacros['mPrtExecPolStubCopy'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPol」の帳票出力APIを呼び出し
    await OpenReport('rPol', '');
    CloseWindow('rPol');
    // TODO: [サーバ連携] レポート「rPolStub」の帳票出力APIを呼び出し
    await OpenReport('rPolStub', '');
    CloseWindow('rPolStub');
    // TODO: [サーバ連携] レポート「rPolCopy」の帳票出力APIを呼び出し
    await OpenReport('rPolCopy', '');
    CloseWindow('rPolCopy');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_印刷実行（証券＆控＆写２）
window.AccessMacros['mPrtExecPolStubCopy2'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPol」の帳票出力APIを呼び出し
    await OpenReport('rPol', '');
    CloseWindow('rPol');
    // TODO: [サーバ連携] レポート「rPolStub」の帳票出力APIを呼び出し
    await OpenReport('rPolStub', '');
    CloseWindow('rPolStub');
    // TODO: [サーバ連携] レポート「rPolCopy」の帳票出力APIを呼び出し
    await OpenReport('rPolCopy', '');
    CloseWindow('rPolCopy');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_特約条項反映
window.AccessMacros['mOptClsRefl'] = async function() {
    GoToControl('optClsAggr');
    RunCommand('190');
    GoToControl('optClsForPrt');
    RunCommand('191');
};

//M_その他証券記載事項反映
window.AccessMacros['mOthPolDescRefl'] = async function() {
    GoToControl('othPolDescDisp');
    RunCommand('190');
    GoToControl('othPolDescMod');
    RunCommand('191');
};

//M_印刷実行（証券＆控）
window.AccessMacros['mPrtExecPolStub'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPol」の帳票出力APIを呼び出し
    await OpenReport('rPol', '');
    CloseWindow('rPol');
    // TODO: [サーバ連携] レポート「rPolStub」の帳票出力APIを呼び出し
    await OpenReport('rPolStub', '');
    CloseWindow('rPolStub');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_削除指示画面ＯＰＥＮ
window.AccessMacros['mDelInstScrOpen'] = async function() {
    await OpenForm('fDelInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fMainMenu');
};

//M_検索画面ＯＰＥＮ
window.AccessMacros['mSrchScrOpen'] = async function() {
    await OpenForm('fSrchScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    GoToControl('polNum');
    RunCommand('30');
};

//M_次のデータ入力
window.AccessMacros['mNxtDataInp'] = async function() {
    GoToControl('polNum');
};

//M_印刷指示画面ＯＰＥＮ
window.AccessMacros['mPrtInstScrOpen'] = async function() {
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fMainMenu');
};

//M_印刷確認画面ＯＰＥＮ
window.AccessMacros['mPrtConfScrOpen'] = async function() {
    await OpenForm('fPrtConfScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fPrtInstScr');
};

//M_終了
window.AccessMacros['mEnd'] = async function() {
    QuitApp();
};

//M_検索画面を閉じる
window.AccessMacros['mSrchScrClose'] = async function() {
    CloseWindow('fSrchScr');
};

//M_備考欄反映
window.AccessMacros['mRmkColRefl'] = async function() {
    RunCommand('97');
    GoToControl('rmk');
    RunCommand('190');
    GoToControl('rmkForPrt');
    RunCommand('191');
};

//M_印刷実行（控）
window.AccessMacros['mPrtExecStub'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPolStub」の帳票出力APIを呼び出し
    await OpenReport('rPolStub', '');
    CloseWindow('rPolStub');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_メニューに戻る（削除確認画面から）
window.AccessMacros['mRetToMenuFromDelConfScr'] = async function() {
    await OpenForm('fMainMenu');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fDelConfScr');
};

//M_メニューに戻る（削除指示画面から）
window.AccessMacros['mRetToMenuFromDelInstScr'] = async function() {
    await OpenForm('fMainMenu');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fDelInstScr');
};

//M_メニューに戻る（印刷指示画面から）
window.AccessMacros['mRetToMenuFromPrtInstScr'] = async function() {
    await OpenForm('fMainMenu');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fPrtInstScr');
};

//M_メニューに戻る（印刷確認画面から）
window.AccessMacros['mRetToMenuFromPrtConfScr'] = async function() {
    await OpenForm('fMainMenu');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fPrtConfScr');
};

//M_印刷実行（証券）
window.AccessMacros['mPrtExecPol'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPol」の帳票出力APIを呼び出し
    await OpenReport('rPol', '');
    CloseWindow('rPol');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_メニューに戻る（入力画面から）
window.AccessMacros['mRetToMenuFromInpScr'] = async function() {
    await OpenForm('fMainMenu');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fInpScr');
};

//M_印刷実行（写５部）
window.AccessMacros['mPrtExecCopy5'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPolCopy」の帳票出力APIを呼び出し
    await OpenReport('rPolCopy', '');
    CloseWindow('rPolCopy');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_印刷実行（写４部）
window.AccessMacros['mPrtExecCopy4'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPolCopy」の帳票出力APIを呼び出し
    await OpenReport('rPolCopy', '');
    CloseWindow('rPolCopy');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_印刷実行（写３部）
window.AccessMacros['mPrtExecCopy3'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPolCopy」の帳票出力APIを呼び出し
    await OpenReport('rPolCopy', '');
    CloseWindow('rPolCopy');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_印刷実行（写２部）
window.AccessMacros['mPrtExecCopy2'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPolCopy」の帳票出力APIを呼び出し
    await OpenReport('rPolCopy', '');
    CloseWindow('rPolCopy');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_印刷実行（写１部）
window.AccessMacros['mPrtExecCopy1'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPolCopy」の帳票出力APIを呼び出し
    await OpenReport('rPolCopy', '');
    CloseWindow('rPolCopy');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_印刷実行（写１０部）
window.AccessMacros['mPrtExecCopy10'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fPrtConfScr');
    // TODO: [サーバ連携] レポート「rPolCopy」の帳票出力APIを呼び出し
    await OpenReport('rPolCopy', '');
    CloseWindow('rPolCopy');
    // TODO: [サーバ連携] クエリ「qPrtFlgReset」のDB更新/検索処理を実行
    await OpenQuery('qPrtFlgReset');
    // [Web化対応] クエリ「qPrtFlgReset」のCloseは画面が存在しないためスキップ
    await OpenForm('fPrtInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_入力画面ＯＰＥＮ
window.AccessMacros['mInpScrOpen'] = async function() {
    await OpenForm('fInpScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fMainMenu');
};

//M_削除確認画面ＯＰＥＮ
window.AccessMacros['mDelConfScrOpen'] = async function() {
    await OpenForm('fDelConfScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fDelInstScr');
};

//M_訂正画面ＯＰＥＮ
window.AccessMacros['mCorrScrOpen'] = async function() {
    await OpenForm('fInpScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    RunCommand('30');
    CloseWindow('fMainMenu');
};

//M_削除実行
window.AccessMacros['mDelExec'] = async function() {
    await OpenForm('fWaitScr');
    CloseWindow('fDelConfScr');
    // TODO: [サーバ連携] クエリ「qDataDel」のDB更新/検索処理を実行
    await OpenQuery('qDataDel');
    // [Web化対応] クエリ「qDataDel」のCloseは画面が存在しないためスキップ
    await OpenForm('fDelInstScr');
    // [Access制御] Maximize (Webでは不要のためスキップ)
    CloseWindow('fWaitScr');
};

//M_証券番号検索
window.AccessMacros['mPolNumSrch'] = async function() {
    GoToControl('polNum');
    RunCommand('30');
};

//M_２ページ目
window.AccessMacros['m2ndPg'] = async function() {
    GoToControl('insObjWithAttSheetFLG');
};

