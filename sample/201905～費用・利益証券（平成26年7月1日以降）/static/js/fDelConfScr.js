// ==========================================
// 画面固有のJavaScript: F_削除確認画面
// ==========================================

const _dialogForms = {};

document.addEventListener('DOMContentLoaded', function() {

    const el_cmd12 = document.getElementById('cmd12');
    if (el_cmd12) {
        el_cmd12.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mDelExec'] === 'function') {
                window.AccessMacros['mDelExec']();
            }
        });
    }

    const el_cmd13 = document.getElementById('cmd13');
    if (el_cmd13) {
        el_cmd13.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mRetToMenuFromDelConfScr'] === 'function') {
                window.AccessMacros['mRetToMenuFromDelConfScr']();
            }
        });
    }

});
