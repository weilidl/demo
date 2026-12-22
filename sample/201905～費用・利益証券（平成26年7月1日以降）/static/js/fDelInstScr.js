// ==========================================
// 画面固有のJavaScript: F_削除指示画面
// ==========================================

const _dialogForms = {};

document.addEventListener('DOMContentLoaded', function() {

    const el_cmd222 = document.getElementById('cmd222');
    if (el_cmd222) {
        el_cmd222.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mDelConfScrOpen'] === 'function') {
                window.AccessMacros['mDelConfScrOpen']();
            }
        });
    }

    const el_cmd223 = document.getElementById('cmd223');
    if (el_cmd223) {
        el_cmd223.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mRetToMenuFromDelInstScr'] === 'function') {
                window.AccessMacros['mRetToMenuFromDelInstScr']();
            }
        });
    }

    const el_cmd231 = document.getElementById('cmd231');
    if (el_cmd231) {
        el_cmd231.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mDelFlgReset'] === 'function') {
                window.AccessMacros['mDelFlgReset']();
            }
        });
    }

    const el_cmd567 = document.getElementById('cmd567');
    if (el_cmd567) {
        el_cmd567.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPolNumSrch'] === 'function') {
                window.AccessMacros['mPolNumSrch']();
            }
        });
    }

});
