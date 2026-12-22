// ==========================================================
//  Access自動解析ツールによって自動生成されたクエリロジックJS
//  対象クエリ: qBasicTbl
// ==========================================================

// insPer:IIf([保険期間・年] Is Not Null,[保険期間・年] & \"年\") & IIf([保険期間・月] Is Not Null,[保険期間・月] & \"か月\") & IIf([保険期間・日] Is Not Null,[保険期間・日] & \"日\")
function insPer() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('insPerY')  !== '',getValue('insPerY') + '年') + IIf(getValue('insPerM')  !== '',getValue('insPerM') + 'か月') + IIf(getValue('insPerD')  !== '',getValue('insPerD') + '日');
}

// sexStal:IIf([性別・牡FLG]=Yes,\"○\")
function sexStal() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('sexStalFLG') === 'true','○');
}

// sexMare:IIf([性別・牝FLG]=Yes,\"○\")
function sexMare() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('sexMareFLG') === 'true','○');
}

// sexGeld:IIf([性別・センFLG]=Yes,\"○\")
function sexGeld() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('sexGeldFLG') === 'true','○');
}

// purpUseStal:IIf([使用目的・種牡馬FLG]=Yes,\"○\")
function purpUseStal() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseStalFLG') === 'true','○');
}

// purpUseBroodmare:IIf([使用目的・繁殖牝馬FLG]=Yes,\"○\")
function purpUseBroodmare() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseBroodmareFLG') === 'true','○');
}

// purpUseTrainHorse:IIf([使用目的・育成馬FLG]=Yes,\"○\")
function purpUseTrainHorse() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseTrainHorseFLG') === 'true','○');
}

// purpUseUndecLocalPlanHorse:IIf([使用目的・未定馬・地方予定馬FLG]=Yes,\"未定馬・地方予定馬  \")
function purpUseUndecLocalPlanHorse() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseUndecLocalPlanHorseFLG') === 'true','未定馬・地方予定馬  ');
}

// purpUseCtrlHR:IIf([使用目的・中央競馬・平地３歳以上FLG]=Yes Or [使用目的・中央競馬・平地２歳FLG]=Yes Or [使用目的・中央競馬・障害FLG]=Yes,\"○\")
function purpUseCtrlHR() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseCtrlHRFlatO3YFLG') === 'true'  ||  getValue('purpUseCtrlHRFlat2YFLG') === 'true'  ||  getValue('purpUseCtrlHRObstFLG') === 'true','○');
}

// purpUseLocalHR:IIf([使用目的・地方競馬・平地３歳以上FLG]=Yes Or [使用目的・地方競馬・平地２歳FLG]=Yes,\"○\")
function purpUseLocalHR() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseLocalHRFlatO3YFLG') === 'true'  ||  getValue('purpUseLocalHRFlat2YFLG') === 'true','○');
}

// purpUseGenHorse:IIf([使用目的・一般馬FLG]=Yes,\"一般馬  \")
function purpUseGenHorse() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseGenHorseFLG') === 'true','一般馬  ');
}

// purpUseOth:IIf([使用目的・一般馬FLG]=Yes Or [使用目的・未定馬・地方予定馬FLG]=Yes,\"○\")
function purpUseOth() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseGenHorseFLG') === 'true'  ||  getValue('purpUseUndecLocalPlanHorseFLG') === 'true','○');
}

// runCondFlat:IIf([使用目的・中央競馬・平地３歳以上FLG]=Yes Or [使用目的・中央競馬・平地２歳FLG]=Yes Or [使用目的・地方競馬・平地３歳以上FLG]=Yes Or [使用目的・地方競馬・平地２歳FLG]=Yes,\"○\")
function runCondFlat() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseCtrlHRFlatO3YFLG') === 'true'  ||  getValue('purpUseCtrlHRFlat2YFLG') === 'true'  ||  getValue('purpUseLocalHRFlatO3YFLG') === 'true'  ||  getValue('purpUseLocalHRFlat2YFLG') === 'true','○');
}

// runCondObst:IIf([使用目的・中央競馬・障害FLG]=Yes,\"○\")
function runCondObst() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('purpUseCtrlHRObstFLG') === 'true','○');
}

// classMiscStillbDamCovFor30D:IIf([区分・流死産損害担保（生後３０日用）FLG]=Yes,\"流死産\015\012損害担保\015\012(生後30日用)\")
function classMiscStillbDamCovFor30D() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('classMiscStillbDamCovFor30DFLG') === 'true','流死産\n損害担保\n(生後30日用)');
}

// classMiscStillbDamCov:IIf([区分・流死産損害担保FLG]=Yes,\"流死産\015\012損害担保\")
function classMiscStillbDamCov() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('classMiscStillbDamCovFLG') === 'true','流死産\n損害担保');
}

// classLossRaceAbilCov:IIf([区分・競走能力喪失担保FLG]=Yes,\"競 走 能 力\015\012喪 失 担 保\")
function classLossRaceAbilCov() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('classLossRaceAbilCovFLG') === 'true','競 走 能 力\n喪 失 担 保');
}

// classTrainHorseLossRaceAbilCov:IIf([区分・育成馬競走能力喪失担保FLG]=Yes,\"育   成   馬\015\012競 走 能 力\015\012喪 失 担 保\")
function classTrainHorseLossRaceAbilCov() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('classTrainHorseLossRaceAbilCovFLG') === 'true','育   成   馬\n競 走 能 力\n喪 失 担 保');
}

// prmClassProv:IIf([保険料区分]=\"暫　定\",\"○\")
function prmClassProv() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('cmb1260') === '暫 定','○');
}

// prmClassDef:IIf([保険料区分]=\"確　定\",\"○\")
function prmClassDef() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('cmb1260') === '確 定','○');
}

// totPrmDisp:[基本・保険料]+[流死産損害担保・保険料]+[競走能力喪失担保・保険料]+[種牡馬授胎能力障害拡張担保・保険料]
function totPrmDisp() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return pNum(getValue('basicPrm')) + pNum(getValue('miscStillbDamCovPrm'))+pNum(getValue('lossRaceAbilCovPrm')) + pNum(getValue('stalConcAbilDisabExtCovPrm'));
}

// optClsFireLghtnCov:IIf([特約条項・火災・落雷担保FLG]=Yes,\"○\")
function optClsFireLghtnCov() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsFireLghtnCovFLG') === 'true','○');
}

// optClsLegInfDisCov:IIf([特約条項・法定伝染病担保FLG]=Yes,\"○\")
function optClsLegInfDisCov() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsLegInfDisCovFLG') === 'true','○');
}

// optClsWaterDisCov:IIf([特約条項・水災担保FLG]=Yes,\"○\")
function optClsWaterDisCov() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsWaterDisCovFLG') === 'true','○');
}

// optClsMiscStillbDamCov30D:IIf([特約条項・流死産損害担保（生後３０日）FLG]=Yes,\"○\")
function optClsMiscStillbDamCov30D() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsMiscStillbDamCov30DFLG') === 'true','○');
}

// optClsLossRaceAbilCov:IIf([特約条項・競走能力喪失担保FLG]=Yes,\"○\")
function optClsLossRaceAbilCov() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsLossRaceAbilCovFLG') === 'true','○');
}

// optClsStalFuncLossCov:IIf([特約条項・種牡馬機能喪失担保FLG]=Yes,\"○\")
function optClsStalFuncLossCov() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsStalFuncLossCovFLG') === 'true','○');
}

// optClsStalConcAbilDisabExtCov:IIf([特約条項・種牡馬授胎能力障害拡張担保FLG]=Yes,\"○\")
function optClsStalConcAbilDisabExtCov() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsStalConcAbilDisabExtCovFLG') === 'true','○');
}

// optClsInsLiabEndAgmtA:IIf([特約条項・保険責任終期取決ＡFLG]=Yes,\"○\")
function optClsInsLiabEndAgmtA() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsInsLiabEndAgmtAFLG') === 'true','○');
}

// optClsInsLiabEndAgmtB:IIf([特約条項・保険責任終期取決ＢFLG]=Yes,\"○\")
function optClsInsLiabEndAgmtB() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsInsLiabEndAgmtBFLG') === 'true','○');
}

// optClsCompContr:IIf([特約条項・包括契約FLG]=Yes,\"○\")
function optClsCompContr() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsCompContrFLG') === 'true','○');
}

// optClsNoAccRtn:IIf([特約条項・無事故戻しFLG]=Yes,\"○\")
function optClsNoAccRtn() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsNoAccRtnFLG') === 'true','○');
}

// optClsTer:IIf([特約条項・テロFLG]=Yes,\"○\")
function optClsTer() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsTerFLG') === 'true','○');
}

// optClsTerRskExcl:IIf([特約条項・テロFLG]=Yes,\"テロ危険等\015\012不  担  保\")
function optClsTerRskExcl() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('optClsTerFLG') === 'true','テロ危険等\n不  担  保');
}

// othPolDescDisp:IIf([共同保険FLG]=Yes,\"共同保険特約　\") & IIf([区分・流死産損害担保（生後３０日用）FLG]=Yes,\"流死産損害担保特約（生後３０日用）　\") & IIf([区分・育成馬競走能力喪失担保FLG]=Yes,\"育成馬競走能力喪失担保特約　\") & IIf([使用目的・未定馬・地方予定馬] Is Not Null,[使用目的・未定馬・地方予定馬]) & IIf([使用目的・一般馬] Is Not Null,[使用目的・一般馬]) & IIf([その他証券記載事項] Is Not Null,[その他証券記載事項]) & \"　\"
function othPolDescDisp() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('coInsFLG') === 'true','共同保険特約 ') + IIf(getValue('classMiscStillbDamCovFor30DFLG') === 'true','流死産損害担保特約（生後３０日用） ') + IIf(getValue('classTrainHorseLossRaceAbilCovFLG') === 'true','育成馬競走能力喪失担保特約 ') + IIf(getValue('purpUseUndecLocalPlanHorse')  !== '',getValue('purpUseUndecLocalPlanHorse')) + IIf(getValue('purpUseGenHorse')  !== '',getValue('purpUseGenHorse')) + IIf(getValue('othPolDesc')  !== '',getValue('othPolDesc')) + ' ';
}

// rmkDisp:IIf([備考] Is Not Null,[備考] & Chr(13) & Chr(10)) & IIf([共同保険FLG]=Yes,\"共同保険に関しては別紙のとおり\") & \"　\"
function rmkDisp() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('rmk')  !== '',getValue('rmk') + '\n') + IIf(getValue('coInsFLG') === 'true','共同保険に関しては別紙のとおり') + ' ';
}

// reiss:IIf([再交付FLG]=Yes,\"再交付\")
function reiss() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('reissFLG') === 'true','再交付');
}

// init:Left([フリー欄],1)
function init() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return Left(getValue('freeCol'),1);
}

// creaDateSort:Format([作成日],\"Short Date\")
function creaDateSort() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return Format(getValue('txt1274'),'Short Date');
}

// sort:Mid([フリー欄],7,50)
function sort() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return Mid(getValue('freeCol'),7,50);
}

