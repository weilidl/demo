// ==========================================
// 画面固有のJavaScript: F_メインメニュー
// ==========================================

const _dialogForms = {};

document.addEventListener('DOMContentLoaded', function() {

    const el_lbl0 = document.getElementById('lbl0');
    if (el_lbl0) {
        el_lbl0.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['lbl0_click'] === 'function') {
                window.AccessMacros['lbl0_click'](e);
            } else {
                console.log('lbl0 がクリックされました。自動遷移を試みます: lbl0');
                if (typeof OpenForm === 'function') OpenForm('lbl0');
            }
        });
    }

    const el_cmd1 = document.getElementById('cmd1');
    if (el_cmd1) {
        el_cmd1.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mInpScrOpen'] === 'function') {
                window.AccessMacros['mInpScrOpen']();
            }
        });
    }

    const el_cmd2 = document.getElementById('cmd2');
    if (el_cmd2) {
        el_cmd2.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mCorrScrOpen'] === 'function') {
                window.AccessMacros['mCorrScrOpen']();
            }
        });
    }

    const el_cmd3 = document.getElementById('cmd3');
    if (el_cmd3) {
        el_cmd3.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtInstScrOpen'] === 'function') {
                window.AccessMacros['mPrtInstScrOpen']();
            }
        });
    }

    const el_cmd5 = document.getElementById('cmd5');
    if (el_cmd5) {
        el_cmd5.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mEnd'] === 'function') {
                window.AccessMacros['mEnd']();
            }
        });
    }

});
