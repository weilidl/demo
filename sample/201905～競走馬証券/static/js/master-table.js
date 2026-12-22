// ==========================================
// マスタ選択肢データ (事前フィルタ・ソート済 / 自動生成)
// ==========================================
window.masterTables = window.masterTables || {};

window.masterTables['tEra_applDateEra'] = [
    { "value": "令和", "label": "令和" },
    { "value": "平成", "label": "平成" },
    { "value": "昭和", "label": "昭和" },
    { "value": "大正", "label": "大正" }
];

window.masterTables['tAMPM'] = [
    { "value": "午後", "label": "午後" },
    { "value": "午前", "label": "午前" }
];

window.masterTables['tTypTbl_typ'] = [
    { "value": "サラ", "label": "サラブレッド" },
    { "value": "サラ系", "label": "サラブレッド系" },
    { "value": "アラ", "label": "アラブ" },
    { "value": "アラ系", "label": "アラブ系" },
    { "value": "アア", "label": "アングロアラブ" }
];

window.masterTables['tDawnFull'] = [
    { "value": "明け", "label": "明け" },
    { "value": "満", "label": "満" }
];

window.masterTables['tProdArea'] = [
    { "value": "北海道", "label": "北海道" },
    { "value": "浦河町", "label": "浦河町" },
    { "value": "えりも町", "label": "えりも町" },
    { "value": "様似町", "label": "様似町" },
    { "value": "日高町", "label": "日高町" },
    { "value": "三石町", "label": "三石町" },
    { "value": "愛国", "label": "愛国" },
    { "value": "米国", "label": "米国" },
    { "value": "英国", "label": "英国" },
    { "value": "新冠町", "label": "新冠町" }
];

window.masterTables['tHairColorTbl'] = [
    { "value": "鹿毛", "label": "鹿毛" },
    { "value": "黒鹿毛", "label": "黒鹿毛" },
    { "value": "青鹿毛", "label": "青鹿毛" },
    { "value": "栗毛", "label": "栗毛" },
    { "value": "栃栗毛", "label": "栃栗毛" },
    { "value": "青毛", "label": "青毛" },
    { "value": "芦毛", "label": "芦毛" },
    { "value": "粕毛", "label": "粕毛" }
];

window.masterTables['tPrmClassTbl'] = [
    { "value": "確　定", "label": "確　定" },
    { "value": "暫　定", "label": "暫　定" }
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
