// ==========================================
// 画面固有のJavaScript: F_メインメニュー
// ==========================================

const _dialogForms = {};

document.addEventListener('DOMContentLoaded', function() {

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

    const el_cmd4 = document.getElementById('cmd4');
    if (el_cmd4) {
        el_cmd4.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mDelInstScrOpen'] === 'function') {
                window.AccessMacros['mDelInstScrOpen']();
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
