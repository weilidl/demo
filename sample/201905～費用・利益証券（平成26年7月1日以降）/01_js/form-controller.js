// ==========================================================
//  フォーム制御ロジック (ボタン・イベントハンドラバインド)
// ==========================================================

document.addEventListener('DOMContentLoaded', function() {

    // --------------------------------------------------
    //  防御的CSSの動的挿入（インプットの縦切れ・枠はみ出し防止）
    // --------------------------------------------------
    const style = document.createElement('style');
    style.textContent = `
        .access-input, .access-select {
            padding: 0px 2px !important;
            line-height: 1.0 !important;
            display: inline-flex !important;
            align-items: center !important;
        }
        textarea.access-input {
            padding: 2px 4px !important;
            line-height: 1.2 !important;
            display: block !important;
        }
    `;
    document.head.appendChild(style);

    // --------------------------------------------------
    //  動的文字サイズ縮小（文字切れ完全防止）
    // --------------------------------------------------
    function adjustInputFonts() {
        const inputs = document.querySelectorAll('.access-input, .access-select');
        inputs.forEach(el => {
            const parent = el.closest('.access-absolute-item');
            if (!parent) return;

            const parentHeight = parent.clientHeight || parent.offsetHeight;
            if (parentHeight <= 0) return;

            // 親要素の本来のフォントサイズを取得
            let fontSizeStr = window.getComputedStyle(parent).fontSize;
            if (!fontSizeStr) return;

            let fontSize = parseFloat(fontSizeStr);
            if (isNaN(fontSize) || fontSize <= 0) return;

            // 初期フォントサイズを設定
            el.style.fontSize = fontSize + 'px';

            // 境界高さ：親の高さ - ボーダー厚み（上下で約2px）
            const maxContentHeight = parentHeight - 2;

            let limit = 50;
            // 縦切れを防ぐため、フォントの高さが枠内に収まるまで縮小
            while (fontSize > 4 && (el.scrollHeight > maxContentHeight || fontSize > maxContentHeight) && limit > 0) {
                fontSize -= 0.5;
                el.style.fontSize = fontSize + 'px';
                limit--;
            }
        });
    }

    function showTab(pageIndex) {
        const tabEl = document.querySelector(`.nav-tabs .nav-item:nth-child(${pageIndex + 1}) .nav-link`);
        if (tabEl) {
            const tab = new bootstrap.Tab(tabEl);
            tab.show();
            console.log(`[Form Controller] Tab ${pageIndex + 1} へ切り替え完了`);
        }
    }

    // タブ切り替え時にフォント調整を再実行（非表示だったタブのサイズ再計算）
    document.addEventListener('shown.bs.tab', function() {
        adjustInputFonts();
    });

    // --------------------------------------------------
    //  Access クエリ連動再計算（状態監視・自動反映）ロジック
    // --------------------------------------------------
    function getValue(id) {
        const el = document.getElementById(id);
        if (!el) return '';
        if (el.type === 'checkbox') {
            return el.checked ? 'true' : 'false';
        }
        return el.value || '';
    }

    function IIf(cond, trueVal, falseVal = '') {
        return cond ? trueVal : falseVal;
    }

    // insPer (保険期間)
    function computeInsPer() {
        const y = getValue('保険期間・年');
        const m = getValue('保険期間・月');
        const d = getValue('保険期間・日');
        return IIf(y !== '', y + '年') + IIf(m !== '', m + 'か月') + IIf(d !== '', d + '日');
    }

    // insuredNmForPrt (被保険者氏名印刷用)
    function computeInsuredNmForPrt() {
        const flg = getValue('被保険者氏名・付属別紙FLG');
        const name = getValue('被保険者氏名');
        if (flg === 'true') {
            return '　　　　　　　　　　　　　　　　　　　　　　付属別紙のとおり';
        } else {
            return name;
        }
    }

    // payMthdForPrt (払込方法（ＷＳ用）)
    function computePayMthdForPrt() {
        return getValue('払込方法選択');
    }

    // insAmtEtcWithAttSheet (保険金額等（別紙あり）)
    function computeInsAmtEtcWithAttSheet() {
        const per1AccInsAmt = getValue('保険金額・１事故につき');
        const duringInsPerInsAmt = getValue('保険期間中・保険金額');
        const per1AccDedAmt = getValue('免責金額・１事故につき');
        const covRskAcc = getValue('担保する危険・事故');
        const covDam = getValue('担保する損害');

        let part1 = IIf(per1AccInsAmt !== '' || duringInsPerInsAmt !== '', '（支払限度額）');

        let part2 = IIf(per1AccInsAmt === '別紙のとおり', '　　　　１事故につき　別紙のとおり\r\n',
                        IIf(per1AccInsAmt !== '', '　　　　１事故につき　' + per1AccInsAmt + '円\r\n', ''));

        let part3 = IIf(per1AccInsAmt !== '' && duringInsPerInsAmt === '別紙のとおり', '　　　　　　　　　　　保険期間中　　別紙のとおり\r\n',
                        IIf(per1AccInsAmt !== '' && duringInsPerInsAmt !== '', '　　　　　　　　　　　保険期間中　　' + duringInsPerInsAmt + '円\r\n',
                            IIf(per1AccInsAmt === '' && duringInsPerInsAmt === '別紙のとおり', '　　　　保険期間中　　別紙のとおり\r\n',
                                IIf(per1AccInsAmt === '' && duringInsPerInsAmt !== '', '　　　　保険期間中　　' + duringInsPerInsAmt + '円\r\n', ''))));

        let part4 = IIf(per1AccDedAmt === '別紙のとおり', '（免責金額）　　　　　１事故につき　別紙のとおり\r\n',
                        IIf(per1AccDedAmt !== '', '（免責金額）　　　　　１事故につき　' + per1AccDedAmt + '千円\r\n', ''));

        let part5 = IIf(covRskAcc !== '', '（担保する危険・事故）別紙のとおり\r\n', '');
        let part6 = IIf(covDam !== '', '（担保する損害）　　　別紙のとおり\r\n', '');

        return part1 + part2 + part3 + part4 + part5 + part6;
    }

    // insAmtEtcNoAttSheet (保険金額等（別紙なし）)
    function computeInsAmtEtcNoAttSheet() {
        const covItem1 = getValue('担保項目１');
        const covItem1InsAmt = getValue('担保項目１・保険金額');
        const covItem1DedAmt = getValue('担保項目１・免責金額');
        const covItem2 = getValue('担保項目２');
        const covItem2InsAmt = getValue('担保項目２・保険金額');
        const covItem2DedAmt = getValue('担保項目２・免責金額');
        const insAmtManInp = getValue('保険金額・手入力');

        let res = '';
        res += IIf(covItem1 !== '', covItem1 + '　');
        res += IIf(covItem1InsAmt !== '', '保険金額　' + covItem1InsAmt + '円\r\n');
        res += IIf(covItem1DedAmt !== '', '免責金額　' + covItem1DedAmt + '千円\r\n');
        res += IIf(covItem2 !== '', covItem2 + '　');
        res += IIf(covItem2InsAmt !== '', '保険金額　' + covItem2InsAmt + '円\r\n');
        res += IIf(covItem2DedAmt !== '', '免責金額　' + covItem2DedAmt + '千円\r\n');
        res += IIf(insAmtManInp !== '', '保険金額　' + insAmtManInp);
        return res;
    }

    // insObjAggr (保険の目的集約)
    function computeInsObjAggr() {
        const insObj = getValue('保険の目的');
        const withAttSheetFLG = getValue('保険の目的・付属別紙ありFLG');
        const noAttSheetFLG = getValue('保険の目的・付属別紙なしFLG');

        let res = IIf(insObj !== '', insObj + '\r\n');
        res += IIf(withAttSheetFLG === 'true', computeInsAmtEtcWithAttSheet());
        res += IIf(noAttSheetFLG === 'true', computeInsAmtEtcNoAttSheet() + '　');
        return res;
    }

    // optClsAggr (特約条項集約)
    function computeOptClsAggr() {
        const instPayLargeFLG = getValue('分割払（大口）FLG');
        const instPayGenFLG = getValue('分割払（一般）FLG');
        const initAcctTrfFLG = getValue('初回口振ＦＬＧ');
        const creditPayFLG = getValue('クレジット払ＦＬＧ');
        const coInsFLG = getValue('共同保険ＦＬＧ');
        const eventCancelInsOptCls = getValue('興行中止保険特約');
        const optClsManInp = getValue('特約条項・手入力');

        let res = '';
        res += IIf(instPayLargeFLG === 'true', '保険料分割払（大口）　');
        res += IIf(instPayGenFLG === 'true', '保険料分割払（一般）　');
        res += IIf(initAcctTrfFLG === 'true', '初回口振　');
        res += IIf(creditPayFLG === 'true', 'クレジットカード保険料支払　');
        res += IIf(coInsFLG === 'true', '共同保険特約　');
        res += IIf(eventCancelInsOptCls !== '', eventCancelInsOptCls + '　');
        res += optClsManInp + '　';
        return res;
    }

    // rmk (備考)
    function computeRmk() {
        const rmkManInp = getValue('備考・手入力');
        const coInsFLG = getValue('共同保険ＦＬＧ');

        return IIf(rmkManInp !== '', rmkManInp + '  ') + IIf(coInsFLG === 'true', '共同保険に関しては別紙のとおり') + '　';
    }

    // --------------------------------------------------
    //  2ページ目のグループ活性化・非活性化（状態連動）制御
    // --------------------------------------------------
    const group1Ids = [
        '保険金額・１事故につき',
        '保険期間中・保険金額',
        '免責金額・１事故につき',
        '担保する危険・事故',
        '担保する損害'
    ];

    const group2Ids = [
        '担保項目１',
        '担保項目１・保険金額',
        '担保項目１・免責金額',
        '担保項目２',
        '担保項目２・保険金額',
        '担保項目２・免責金額',
        '保険金額・手入力'
    ];

    function updatePage2GroupStates() {
        const withAttSheet = document.getElementById('保険の目的・付属別紙ありFLG');
        const noAttSheet = document.getElementById('保険の目的・付属別紙なしFLG');

        const isGroup1Enabled = withAttSheet && withAttSheet.checked;
        const isGroup2Enabled = noAttSheet && noAttSheet.checked;

        group1Ids.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                if (isGroup1Enabled) {
                    el.removeAttribute('disabled');
                    el.style.backgroundColor = '#ffffff';
                    // 【ユーザー要求】付属別紙ありのチェック時、自動で「別紙のとおり」を埋めて全自動連動させる
                    if (!el.value || el.value === '') {
                        el.value = '別紙のとおり';
                        // 重算を走らせるためにイベントをトリガー
                        el.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                } else {
                    el.setAttribute('disabled', 'true');
                    el.style.backgroundColor = '#e0e0e0';
                    el.value = '';
                }
            }
        });

        group2Ids.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                if (isGroup2Enabled) {
                    el.removeAttribute('disabled');
                    el.style.backgroundColor = '#ffffff';
                } else {
                    el.setAttribute('disabled', 'true');
                    el.style.backgroundColor = '#e0e0e0';
                    el.value = '';
                }
            }
        });
    }

    // 全ての計算フィールドを再計算してDOMに反映
    function recalculateAll() {
        // 1. insPer -> 保険期間
        const insPerVal = computeInsPer();
        const elInsPer = document.getElementById('保険期間');
        if (elInsPer) {
            elInsPer.value = insPerVal;
        }

        // 2. insuredNmForPrt -> 被保険者氏名印刷用
        const insuredNmPrtVal = computeInsuredNmForPrt();
        const elInsuredNmPrt = document.getElementById('被保険者氏名印刷用');
        if (elInsuredNmPrt) {
            elInsuredNmPrt.value = insuredNmPrtVal;
        }

        // 3. payMthdForPrt -> 払込方法（ＷＳ用）
        const payMthdVal = computePayMthdForPrt();
        const elPayMthd = document.getElementById('払込方法（ＷＳ用）');
        if (elPayMthd) {
            elPayMthd.value = payMthdVal;
        }

        // 4. insObjAggr -> 保険の目的集約
        const insObjAggrVal = computeInsObjAggr();
        const elInsObjAggr = document.getElementById('保険の目的集約');
        if (elInsObjAggr) {
            elInsObjAggr.value = insObjAggrVal;
        }

        // 5. optClsAggr -> 特約条項集約
        const optClsAggrVal = computeOptClsAggr();
        const elOptClsAggr = document.getElementById('特約条項集約');
        if (elOptClsAggr) {
            elOptClsAggr.value = optClsAggrVal;
        }

        // 6. rmk -> 備考
        const rmkVal = computeRmk();
        const elRmk = document.getElementById('備考');
        if (elRmk) {
            elRmk.value = rmkVal;
        }

        // 7. 営業店旧FLG logic
        const elBranchOld = document.getElementById('営業店旧FLG');
        if (elBranchOld) {
            const elBranchName = document.getElementById('営業店名');
            const elBranchTel = document.getElementById('営業店TEL');
            if (elBranchName && elBranchTel) {
                if (elBranchOld.checked) {
                    if (!elBranchName.value || elBranchName.value === '本店営業部') {
                        elBranchName.value = '東京営業部 (旧)';
                        elBranchTel.value = '03-1234-5678';
                    }
                } else {
                    if (elBranchName.value === '東京営業部 (旧)') {
                        elBranchName.value = '本店営業部';
                        elBranchTel.value = '03-9876-5432';
                    }
                }
            }
        }

        // 8. 作成日・元号 / 年 / 月 / 日 logic
        const changeEra = getValue('変更作成日・元号');
        const changeY = getValue('変更作成日・年');
        const changeM = getValue('変更作成日・月');
        const changeD = getValue('変更作成日・日');

        const elCreaEra = document.getElementById('作成日・元号');
        const elCreaY = document.getElementById('作成日・年');
        const elCreaM = document.getElementById('作成日・月');
        const elCreaD = document.getElementById('作成日・日');

        if (elCreaEra) {
            elCreaEra.value = changeEra !== '' ? changeEra : '平成'; // Default to creation era
        }
        if (elCreaY) {
            elCreaY.value = changeY !== '' ? changeY : '26'; // Default to creation year
        }
        if (elCreaM) {
            elCreaM.value = changeM !== '' ? changeM : '07'; // Default to creation month
        }
        if (elCreaD) {
            elCreaD.value = changeD !== '' ? changeD : '01'; // Default to creation day
        }

        // 9. 警告提示ボックス 「ラベル821」の契約種類に応じた表示・非表示連動処理
        const contractType = getValue('契約種類');
        const elTxt821 = document.getElementById('ラベル821');
        if (elTxt821) {
            if (contractType === '医療事故調査費用保険') {
                elTxt821.value = '医療事故調査費用保険の場合、保険の目的に\r\n「保険金額　別紙明細書のとおり」と入力し反映をクリック';
                elTxt821.style.display = 'block';
            } else {
                elTxt821.value = '';
                elTxt821.style.display = 'none';
            }
        }
    }

    // イベントバインド: 入力や変更のたびに全自動で再計算
    document.addEventListener('input', recalculateAll);
    document.addEventListener('change', recalculateAll);

    // 相互排他的なチェックボックスのクリック制御
    document.addEventListener('change', function(e) {
        const target = e.target;
        if (!target) return;

        // すべての排他的なチェックボックスのペア
        const exclusions = [
            ['保険の目的・付属別紙ありFLG', '保険の目的・付属別紙なしFLG'],
            ['再交付ＦＬＧ', '再交付表示不要FLG'],
            ['分割払（大口）FLG', '分割払（一般）FLG'],
            ['初回口振ＦＬＧ', 'クレジット払ＦＬＧ']
        ];

        exclusions.forEach(pair => {
            if (pair.includes(target.id) && target.checked) {
                const otherId = pair.find(id => id !== target.id);
                const other = document.getElementById(otherId);
                if (other) {
                    other.checked = false;
                    other.dispatchEvent(new Event('change', { bubbles: true }));
                }
            }
        });

        // 第二ページチェックボックスの状態監視
        if (target.id === '保険の目的・付属別紙ありFLG' || target.id === '保険の目的・付属別紙なしFLG') {
            updatePage2GroupStates();
        }
    });

    // 初期化時に再計算・活性状態制御・フォントサイズ調整を実行
    recalculateAll();
    updatePage2GroupStates();
    adjustInputFonts();

    // --------------------------------------------------
    //  既存のボタン・ナビゲーション制御
    // --------------------------------------------------

    // 「証券番号検索」ボタン
    const el_cmd773 = document.getElementById('コマンド773');
    if (el_cmd773) {
        el_cmd773.addEventListener('click', function(e) {
            e.preventDefault();
            window.RunCommand('30');
        });
    }

    // ２画面目への遷移ボタン群
    const el_pg2_1 = document.getElementById('２ページ目');
    const el_pg2_2 = document.getElementById('コマンド711');
    [el_pg2_1, el_pg2_2].forEach(el => {
        if (el) {
            el.addEventListener('click', function(e) {
                e.preventDefault();
                showTab(1);
            });
        }
    });

    // ３画面目への遷移ボタン群
    const el_pg3_1 = document.getElementById('コマンド790');
    const el_pg3_2 = document.getElementById('１ページ目');
    [el_pg3_1, el_pg3_2].forEach(el => {
        if (el) {
            el.addEventListener('click', function(e) {
                e.preventDefault();
                showTab(2);
            });
        }
    });

    // １画面目への遷移ボタン群
    const el_pg1_1 = document.getElementById('コマンド482');
    const el_pg1_2 = document.getElementById('コマンド712');
    [el_pg1_1, el_pg1_2].forEach(el => {
        if (el) {
            el.addEventListener('click', function(e) {
                e.preventDefault();
                showTab(0);
            });
        }
    });

    // 保険の目的反映
    const el_cmd739 = document.getElementById('コマンド739');
    if (el_cmd739) {
        el_cmd739.addEventListener('click', function(e) {
            e.preventDefault();
            const dest = document.getElementById('保険の目的印刷用');
            if (dest) {
                dest.value = computeInsObjAggr();
                dest.dispatchEvent(new Event('input', { bubbles: true }));
                dest.dispatchEvent(new Event('change', { bubbles: true }));
            }
            window.GoToControl('保険の目的集約');
            window.RunCommand('190');
            window.GoToControl('保険の目的印刷用');
            window.RunCommand('191');
        });
    }

    // 特約反映
    const el_optRefl = document.getElementById('特約反映');
    if (el_optRefl) {
        el_optRefl.addEventListener('click', function(e) {
            e.preventDefault();
            const dest = document.getElementById('特約条項印刷用');
            if (dest) {
                dest.value = computeOptClsAggr();
                dest.dispatchEvent(new Event('input', { bubbles: true }));
                dest.dispatchEvent(new Event('change', { bubbles: true }));
            }
            window.GoToControl('特約条項集約');
            window.RunCommand('190');
            window.GoToControl('特約条項印刷用');
            window.RunCommand('191');
        });
    }

    // 備考反映
    const el_cmd670 = document.getElementById('コマンド670');
    if (el_cmd670) {
        el_cmd670.addEventListener('click', function(e) {
            e.preventDefault();
            const dest = document.getElementById('備考印刷用');
            if (dest) {
                dest.value = computeRmk();
                dest.dispatchEvent(new Event('input', { bubbles: true }));
                dest.dispatchEvent(new Event('change', { bubbles: true }));
            }
            window.RunCommand('97');
            window.GoToControl('備考');
            window.RunCommand('190');
            window.GoToControl('備考印刷用');
            window.RunCommand('191');
        });
    }

    // 「次のデータ」ボタン (レコード新規追加・フォームリセット)
    const el_cmd639 = document.getElementById('コマンド639');
    if (el_cmd639) {
        el_cmd639.addEventListener('click', function(e) {
            e.preventDefault();

            document.querySelectorAll('input.access-input, textarea.access-input').forEach(input => {
                if (input.id !== '証券番号') {
                    input.value = '';
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                }
            });

            document.querySelectorAll('input.access-check').forEach(chk => {
                chk.checked = false;
                chk.dispatchEvent(new Event('change', { bubbles: true }));
            });

            document.querySelectorAll('select.access-select').forEach(sel => {
                sel.selectedIndex = 0;
                sel.dispatchEvent(new Event('change', { bubbles: true }));
            });

            const el_policy = document.getElementById('証券番号');
            if (el_policy) {
                el_policy.removeAttribute('disabled');
                el_policy.removeAttribute('readonly');
                window.GoToControl('証券番号');
            }
            showTab(0);
        });
    }

    // メニューに戻るボタン
    const el_retToMenu = document.getElementById('メニューに戻る１');
    if (el_retToMenu) {
        el_retToMenu.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm("メニューに戻りますか？ 現在編集中の内容は破棄されます。")) {
                window.location.href = "Form_F_メインメニュー.html";
            }
        });
    }
});
