// ==========================================
// マスタ選択肢データ (事前フィルタ・ソート済 / 自動生成)
// ==========================================
window.masterTables = window.masterTables || {};

window.masterTables['tContrTypTbl_contrTyp'] = [
    { "value": "興行中止保険", "label": "1" },
    { "value": "違約金保険", "label": "2" },
    { "value": "天候保険", "label": "3" },
    { "value": "ユーザーサービス費用保険", "label": "4" },
    { "value": "医療事故調査費用保険", "label": "5" }
];

window.masterTables['tEra_contrDateEra'] = [
    { "value": "令和", "label": "令和" },
    { "value": "平成", "label": "平成" },
    { "value": "昭和", "label": "昭和" },
    { "value": "大正", "label": "大正" }
];

window.masterTables['tAMPM'] = [
    { "value": "午後", "label": "午後" },
    { "value": "午前", "label": "午前" }
];

window.masterTables['tPayMthd'] = [
    { "value": "一括払", "label": "一括払" },
    { "value": "年払　２回（口座振替）", "label": "年払　２回（口座振替）" },
    { "value": "月払　４回（口座振替）", "label": "月払　４回（口座振替）" },
    { "value": "一括払\n（口座振替）", "label": "一括払 （口座振替）" },
    { "value": "年払", "label": "年払" },
    { "value": "年払（口座振替）", "label": "年払（口座振替）" },
    { "value": "年払　２回", "label": "年払　２回" },
    { "value": "一般分割\n半年払（２回手集金）", "label": "一般分割 半年払（２回手集金）" },
    { "value": "月払　４回", "label": "月払　４回" },
    { "value": "月払　６回", "label": "月払　６回" },
    { "value": "一般分割\n月払（６回手集金）", "label": "一般分割 月払（６回手集金）" },
    { "value": "月払　６回（口座振替）", "label": "月払　６回（口座振替）" },
    { "value": "月払　１１回", "label": "月払　１１回" },
    { "value": "一般分割\n月払（１１回手集金）", "label": "一般分割 月払（１１回手集金）" },
    { "value": "月払　１１回（口座振替）", "label": "月払　１１回（口座振替）" },
    { "value": "月払　１２回", "label": "月払　１２回" },
    { "value": "一般分割\n１２回（口座振替）", "label": "一般分割 １２回（口座振替）" },
    { "value": "月払　１２回（口座振替）", "label": "月払　１２回（口座振替）" },
    { "value": "一般分割\n月払（１２回口振）", "label": "一般分割 月払（１２回口振）" },
    { "value": "47S", "label": "47S" },
    { "value": "48", "label": "48" },
    { "value": "月払　長期（口座振替）", "label": "月払　長期（口座振替）" },
    { "value": "一般団体　１回払", "label": "一般団体　１回払" },
    { "value": "一般団体　２回払", "label": "一般団体　２回払" },
    { "value": "一般団体（６回）", "label": "一般団体（６回）" },
    { "value": "一般団体（１２回）", "label": "一般団体（１２回）" },
    { "value": "月払　１０回", "label": "月払　１０回" },
    { "value": "一般分割\n月払（１０回手集金）", "label": "一般分割 月払（１０回手集金）" },
    { "value": "月払　１０回（口座振替）", "label": "月払　１０回（口座振替）" },
    { "value": "月払　長期", "label": "月払　長期" },
    { "value": "大口順月払", "label": "大口順月払" },
    { "value": "大口分割\n（順月手集金）", "label": "大口分割 （順月手集金）" },
    { "value": "82", "label": "82" },
    { "value": "82M", "label": "82M" },
    { "value": "83", "label": "83" },
    { "value": "83M", "label": "83M" },
    { "value": "84", "label": "84" },
    { "value": "85", "label": "85" },
    { "value": "85M", "label": "85M" },
    { "value": "86", "label": "86" },
    { "value": "86M", "label": "86M" },
    { "value": "87", "label": "87" },
    { "value": "87M", "label": "87M" },
    { "value": "該当月の　末日\n第２回目以降保険料￥￥￥￥￥￥￥￥￥￥￥￥￥円", "label": "該当月の　末日 第２回目以降保険料￥￥￥￥￥￥￥￥￥￥￥￥￥円" },
    { "value": "", "label": "" },
    { "value": "大口順月払（口座振替）", "label": "大口順月払（口座振替）" },
    { "value": "大口分割\n（口座振替１２回）", "label": "大口分割 （口座振替１２回）" },
    { "value": "8M", "label": "8M" },
    { "value": "8X", "label": "8X" },
    { "value": "8XM", "label": "8XM" },
    { "value": "21", "label": "21" }
];

window.masterTables['tCovItemTbl'] = [
    { "value": "死亡・後遺傷害", "label": "死亡・後遺傷害" }
];

window.masterTables['tPrmClassTbl'] = [
    { "value": "確定", "label": "確定" },
    { "value": "予納", "label": "予納" },
    { "value": "暫定", "label": "暫定" },
    { "value": "概算", "label": "概算" }
];

// ==========================================
// <select> へのマスタ選択肢バインド処理（完成済みリスト反映）
// ==========================================
window.populateSelectFromMaster = function(rootEl) {
    const ctx = rootEl || document;
    const tables = window.masterTables || {};

    ctx.querySelectorAll('select[data-row-source]').forEach(sel => {
        const key = sel.getAttribute('data-row-source');
        const items = tables[key];
        if (!Array.isArray(items) || items.length === 0) return;

        const defVal = sel.getAttribute('data-default-value') || sel.value || '';

        sel.innerHTML = '';
        const emptyOpt = document.createElement('option');
        emptyOpt.value = '';
        emptyOpt.textContent = '';
        sel.appendChild(emptyOpt);

        let matched = false;
        items.forEach(item => {
            const opt = document.createElement('option');
            opt.value = item.value;
            opt.textContent = item.label;
            if (defVal !== '' && opt.value === defVal) {
                opt.selected = true;
                matched = true;
            }
            sel.appendChild(opt);
        });

        if (matched) {
            sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });
};

document.addEventListener('DOMContentLoaded', function() {
    if (typeof window.populateSelectFromMaster === 'function') {
        window.populateSelectFromMaster(document);
    }
});
