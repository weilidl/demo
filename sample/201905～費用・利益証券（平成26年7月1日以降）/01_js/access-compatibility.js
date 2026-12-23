// ==========================================================
//  Access互換ランタイムレイヤー (GoToControl, RunCommand, 等)
// ==========================================================

window.AccessRuntime = {
    activeControlId: null,
    clipboardValue: "",

    registerFocusListener: function() {
        document.querySelectorAll('input, textarea, select').forEach(el => {
            el.addEventListener('focus', () => {
                this.activeControlId = el.id;
            });
        });
    }
};

window.GoToControl = function(controlId) {
    const el = document.getElementById(controlId);
    if (el) {
        el.focus();
        window.AccessRuntime.activeControlId = controlId;
        console.log(`[Access Runtime] GoToControl: ${controlId} にフォーカスを移動`);
    } else {
        console.warn(`[Access Runtime] GoToControl: ${controlId} が見つかりません`);
    }
};

window.RunSQL = function(sql) {
    console.log('[Access SQL] SQLを実行中:', sql);
};

window.RunCommand = function(commandId) {
    const runtime = window.AccessRuntime;
    console.log(`[Access Runtime] RunCommand: コマンドID ${commandId} を実行します`);

    switch (String(commandId)) {
        case "190": // acCmdCopy (コピー)
            if (runtime.activeControlId) {
                const el = document.getElementById(runtime.activeControlId);
                if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
                    runtime.clipboardValue = el.value;
                    console.log(`[Access Runtime] acCmdCopy: 「${runtime.activeControlId}」から値をコピー: "${runtime.clipboardValue}"`);
                }
            }
            break;

        case "191": // acCmdPaste (貼り付け)
            if (runtime.activeControlId) {
                const el = document.getElementById(runtime.activeControlId);
                if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
                    el.value = runtime.clipboardValue;
                    el.dispatchEvent(new Event('input', { bubbles: true }));
                    el.dispatchEvent(new Event('change', { bubbles: true }));
                    console.log(`[Access Runtime] acCmdPaste: 「${runtime.activeControlId}」に値を貼り付け: "${runtime.clipboardValue}"`);
                }
            }
            break;

        case "97": // acCmdSaveRecord (レコード保存)
            console.log("[Access Runtime] acCmdSaveRecord: レコードを一時保存しました。");
            showTempToast("レコードを一時保存しました。");
            break;

        case "30": // acCmdFind (データ検索)
            const keyword = prompt("検索したい証券番号を入力してください（デモ用）:");
            if (keyword) {
                const cleanKeyword = keyword.trim();
                const policyInput = document.getElementById("証券番号");
                if (policyInput) {
                    policyInput.value = cleanKeyword;
                    policyInput.dispatchEvent(new Event('input', { bubbles: true }));
                    policyInput.dispatchEvent(new Event('change', { bubbles: true }));
                    simulateDataFetch(cleanKeyword);
                }
            }
            break;

        default:
            console.log(`[Access Runtime] 未実装コマンド: ${commandId}`);
    }
};

function showTempToast(message) {
    let toast = document.getElementById('access-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'access-toast';
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.right = '20px';
        toast.style.backgroundColor = '#333';
        toast.style.color = '#fff';
        toast.style.padding = '8px 16px';
        toast.style.borderRadius = '4px';
        toast.style.fontSize = '12px';
        toast.style.zIndex = '9999';
        toast.style.transition = 'opacity 0.3s ease';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 2000);
}

function simulateDataFetch(policyNo) {
    showTempToast(`証券番号 ${policyNo} のデータを自動読み込みしました。`);
    const fieldsToFill = {
        "整理番号": "SR-" + policyNo.substring(policyNo.length - 4),
        "契約種類": "興行中止保険",
        "契約日・年": "26",
        "契約日・月": "07",
        "契約日・日": "01",
        "契約日・元号": "平成",
        "保険期間・始期・元号": "平成",
        "保険期間・始期・年": "26",
        "保険期間・始期・月": "07",
        "保険期間・始期・日": "01",
        "保険期間・始期・午前午後": "午後",
        "保険期間・始期・時": "4",
        "保険期間・終期・元号": "平成",
        "保険期間・終期・年": "27",
        "保険期間・終期・月": "07",
        "保険期間・終期・日": "01",
        "保険期間・終期・午前午後": "午後",
        "保険期間・終期・時": "4",
        "保険の目的集約": "興行イベント中止費用に対する補償一式",
        "特約条項集約": "特定中止要因補償追加特約条項",
        "備考": "自動テスト用デモデータ。"
    };

    Object.keys(fieldsToFill).forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.value = fieldsToFill[id];
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    window.AccessRuntime.registerFocusListener();
});
