// ==========================================
// 画面固有のJavaScript: F_印刷指示画面
// ==========================================

const _dialogForms = {};

document.addEventListener('DOMContentLoaded', function() {

    const el_cmd222 = document.getElementById('cmd222');
    if (el_cmd222) {
        el_cmd222.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtConfScrOpen'] === 'function') {
                window.AccessMacros['mPrtConfScrOpen']();
            }
        });
    }

    const el_cmd223 = document.getElementById('cmd223');
    if (el_cmd223) {
        el_cmd223.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mRetToMenuFromPrtInstScr'] === 'function') {
                window.AccessMacros['mRetToMenuFromPrtInstScr']();
            }
        });
    }

    const el_cmd233 = document.getElementById('cmd233');
    if (el_cmd233) {
        el_cmd233.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtFlgReset'] === 'function') {
                window.AccessMacros['mPrtFlgReset']();
            }
        });
    }

    const el_cmd619 = document.getElementById('cmd619');
    if (el_cmd619) {
        el_cmd619.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPolNumSrch'] === 'function') {
                window.AccessMacros['mPolNumSrch']();
            }
        });
    }

});
