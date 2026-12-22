// ==========================================================
//  Access自動解析ツールによって自動生成されたクエリロジックJS
//  対象クエリ: qBasicTbl
// ==========================================================

// insPer:IIf([保険期間・年] Is Not Null,[保険期間・年] & \"年\") & IIf([保険期間・月] Is Not Null,[保険期間・月] & \"か月\") & IIf([保険期間・日] Is Not Null,[保険期間・日] & \"日\")
function insPer() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('insPerY')  !== '',getValue('insPerY') + '年') + IIf(getValue('insPerM')  !== '',getValue('insPerM') + 'か月') + IIf(getValue('insPerD')  !== '',getValue('insPerD') + '日');
}

// brOffNm:IIf([営業店旧FLG]=Yes,[営業店名(旧)],[営業店名(新)])
function brOffNm() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('brOffOldFLG') === 'true',getValue('salesOffNmOld'),getValue('salesOffNmNew'));
}

// brOffTEL:IIf([営業店旧FLG]=Yes,[営業店TEL(旧)],[営業店TEL(新)])
function brOffTEL() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('brOffOldFLG') === 'true',getValue('salesOffTelOld'),getValue('salesOffTelNew'));
}

// insuredNmForPrt:IIf([被保険者氏名・付属別紙FLG]=Yes,\"　　　　　　　　　　　　　　　　　　　　　　付属別紙のとおり\",[被保険者氏名])
function insuredNmForPrt() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('insuredNmAttSheetFLG') === 'true','                      付属別紙のとおり',getValue('insuredNm'));
}

// payMthdForPrt:IIf([払込方法（ＷＳ用）] Is Not Null,[払込方法（ＷＳ用）],IIf([払込方法選択] Is Not Null,[払込方法選択],IIf([払込方法手入力] Is Not Null,[払込方法手入力])))
function payMthdForPrt() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('payMthdForWS')  !== '',getValue('payMthdForWS'),IIf(getValue('payMthdSel')  !== '',getValue('payMthdSel'),IIf(getValue('payMthdManInp')  !== '',getValue('payMthdManInp'))));
}

// payDueDateMincho:IIf([第２回目以降払込期日]=\"ﾏﾂ\" Or [第２回目以降払込期日]=\"末\",[第２回目以降払込期日],\"\")
function payDueDateMincho() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('2ndAndSubseqPayDueDate') === 'ﾏﾂ'  ||  getValue('2ndAndSubseqPayDueDate') === '末',getValue('2ndAndSubseqPayDueDate'),'');
}

// payDueDateGothic:IIf([第２回目以降払込期日]<>\"ﾏﾂ\" And [第２回目以降払込期日]<>\"末\",[第２回目以降払込期日],\"\")
function payDueDateGothic() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('2ndAndSubseqPayDueDate')!=='ﾏﾂ'  &&  getValue('2ndAndSubseqPayDueDate')!=='末',getValue('2ndAndSubseqPayDueDate'),'');
}

// insAmtEtcWithAttSheet:IIf([保険金額・１事故につき] Is Not Null Or [保険期間中・保険金額] Is Not Null,\"（支払限度額）\") & IIf([保険金額・１事故につき]=\"別紙のとおり\",\"　　　　１事故につき　別紙のとおり\015\012\",IIf([保険金額・１事故につき] Is Not Null,\"　　　　１事故につき　\" & [保険金額・１事故につき] & \"円\015\012\")) & IIf([保険金額・１事故につき] Is Not Null And [保険期間中・保険金額]=\"別紙のとおり\",\"　　　　　　　　　　　保険期間中　　別紙のとおり\015\012\",IIf([保険金額・１事故につき] Is Not Null And [保険期間中・保険金額] Is Not Null,\"　　　　　　　　　　　保険期間中　　\" & [保険期間中・保険金額] & \"円\015\012\",IIf([保険金額・１事故につき] Is Null And [保険期間中・保険金額]=\"別紙のとおり\",\"　　　　保険期間中　　別紙のとおり\015\012\",IIf([保険金額・１事故につき] Is Null And [保険期間中・保険金額] Is Not Null,\"　　　　保険期間中　　\" & [保険期間中・保険金額] & \"円\015\012\")))) & IIf([免責金額・１事故につき]=\"別紙のとおり\",\"（免責金額）　　　　　１事故につき　別紙のとおり\015\012\",IIf([免責金額・１事故につき] Is Not Null,\"（免責金額）　　　　　１事故につき　\" & [免責金額・１事故につき] & \"千円\015\012\")) & IIf([担保する危険・事故] Is Not Null,\"（担保する危険・事故）別紙のとおり\015\012\") & IIf([担保する損害] Is Not Null,\"（担保する損害）　　　別紙のとおり\015\012\")
function insAmtEtcWithAttSheet() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('per1AccInsAmt')  !== ''  ||  getValue('duringInsPerInsAmt')  !== '','（支払限度額）') + IIf(getValue('per1AccInsAmt') === '別紙のとおり','    １事故につき 別紙のとおり\n',IIf(getValue('per1AccInsAmt')  !== '','    １事故につき ' + getValue('per1AccInsAmt') + '円\n')) + IIf(getValue('per1AccInsAmt')  !== ''  &&  getValue('duringInsPerInsAmt') === '別紙のとおり','           保険期間中  別紙のとおり\n',IIf(getValue('per1AccInsAmt')  !== ''  &&  getValue('duringInsPerInsAmt')  !== '','           保険期間中  ' + getValue('duringInsPerInsAmt') + '円\n',IIf(getValue('per1AccInsAmt')  === ''  &&  getValue('duringInsPerInsAmt') === '別紙のとおり','    保険期間中  別紙のとおり\n',IIf(getValue('per1AccInsAmt')  === ''  &&  getValue('duringInsPerInsAmt')  !== '','    保険期間中  ' + getValue('duringInsPerInsAmt') + '円\n')))) + IIf(getValue('per1AccDedAmt') === '別紙のとおり','（免責金額）     １事故につき 別紙のとおり\n',IIf(getValue('per1AccDedAmt')  !== '','（免責金額）     １事故につき ' + getValue('per1AccDedAmt') + '千円\n')) + IIf(getValue('covRskAcc')  !== '','（担保する危険・事故）別紙のとおり\n') + IIf(getValue('covDam')  !== '','（担保する損害）   別紙のとおり\n');
}

// insAmtEtcNoAttSheet:IIf([担保項目１] Is Not Null,[担保項目１] & \"　\") & IIf([担保項目１・保険金額] Is Not Null,\"保険金額　\" & [担保項目１・保険金額] & \"円\015\012\") & IIf([担保項目１・免責金額] Is Not Null,\"免責金額　\" & [担保項目１・免責金額] & \"千円\015\012\") & IIf([担保項目２] Is Not Null,[担保項目２] & \"　\") & IIf([担保項目２・保険金額] Is Not Null,\"保険金額　\" & [担保項目２・保険金額] & \"円\015\012\") & IIf([担保項目２・免責金額] Is Not Null,\"免責金額　\" & [担保項目２・免責金額] & \"千円\015\012\") & IIf([保険金額・手入力] Is Not Null,\"保険金額　\" & [保険金額・手入力])
function insAmtEtcNoAttSheet() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('covItem1')  !== '',getValue('covItem1') + ' ') + IIf(getValue('covItem1InsAmt')  !== '','保険金額 ' + getValue('covItem1InsAmt') + '円\n') + IIf(getValue('covItem1DedAmt')  !== '','免責金額 ' + getValue('covItem1DedAmt') + '千円\n') + IIf(getValue('covItem2')  !== '',getValue('covItem2') + ' ') + IIf(getValue('covItem2InsAmt')  !== '','保険金額 ' + getValue('covItem2InsAmt') + '円\n') + IIf(getValue('covItem2DedAmt')  !== '','免責金額 ' + getValue('covItem2DedAmt') + '千円\n') + IIf(getValue('insAmtManInp')  !== '','保険金額 ' + getValue('insAmtManInp'));
}

// insObjAggr:IIf([保険の目的] Is Not Null,[保険の目的] & \"\015\012\") & IIf([保険の目的・付属別紙ありFLG]=Yes,[保険金額等（別紙あり）]) & IIf([保険の目的・付属別紙なしFLG]=Yes,[保険金額等（別紙なし）] & \"　\")
function insObjAggr() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('insObj')  !== '',getValue('insObj') + '\n') + IIf(getValue('insObjWithAttSheetFLG') === 'true',getValue('insAmtEtcWithAttSheet')) + IIf(getValue('insObjNoAttSheetFLG') === 'true',getValue('insAmtEtcNoAttSheet') + ' ');
}

// optClsAggr:IIf([分割払（大口）FLG]=Yes,\"保険料分割払（大口）　\") & IIf([分割払（一般）FLG]=Yes,\"保険料分割払（一般）　\") & IIf([初回口振ＦＬＧ]=Yes,\"初回口振　\") & IIf([クレジット払FLG]=Yes,\"クレジットカード保険料支払　\") & IIf([共同保険FLG]=Yes,\"共同保険特約　\") & IIf([興行中止保険特約] Is Not Null,[興行中止保険特約] & \"　\") & [特約条項・手入力] & \"　\"
function optClsAggr() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('instPayLargeFLG') === 'true','保険料分割払（大口） ') + IIf(getValue('instPayGenFLG') === 'true','保険料分割払（一般） ') + IIf(getValue('initAcctTrfFLG') === 'true','初回口振 ') + IIf(getValue('creditPayFLG') === 'true','クレジットカード保険料支払 ') + IIf(getValue('coInsFLG') === 'true','共同保険特約 ') + IIf(getValue('eventCancelInsOptCls')  !== '',getValue('eventCancelInsOptCls') + ' ') + getValue('optClsManInp') + ' ';
}

// rmk:IIf([備考・手入力] Is Not Null,[備考・手入力] & \"  \") & IIf([共同保険FLG]=Yes,\"共同保険に関しては別紙のとおり\") & \"　\"
function rmk() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('rmkManInp')  !== '',getValue('rmkManInp') + '  ') + IIf(getValue('coInsFLG') === 'true','共同保険に関しては別紙のとおり') + ' ';
}

// creaDateEra:IIf([変更作成日・元号] Is Not Null,[変更作成日・元号],Format([作成日],\"ggg\"))
function creaDateEra() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('modCreaDateEra')  !== '',getValue('modCreaDateEra'),Format(getValue('creaDate'),'ggg'));
}

// creaDateY:IIf([変更作成日・年] Is Not Null,[変更作成日・年],Format([作成日],\"e\"))
function creaDateY() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('modCreaDateY')  !== '',getValue('modCreaDateY'),Format(getValue('creaDate'),'e'));
}

// creaDateM:IIf([変更作成日・月] Is Not Null,[変更作成日・月],Format([作成日],\"m\"))
function creaDateM() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('modCreaDateM')  !== '',getValue('modCreaDateM'),Format(getValue('creaDate'),'m'));
}

// creaDateD:IIf([変更作成日・日] Is Not Null,[変更作成日・日],Format([作成日],\"d\"))
function creaDateD() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return IIf(getValue('modCreaDateD')  !== '',getValue('modCreaDateD'),Format(getValue('creaDate'),'d'));
}

// init:Left([フリー欄],1)
function init() {
    // TODO: 各項目の getValue 処理や状態（State）をここにバインドしてください
    return Left(getValue('freeCol'),1);
}

