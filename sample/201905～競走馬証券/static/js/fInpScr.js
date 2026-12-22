// ==========================================
// 画面固有のJavaScript: F_入力画面
// ==========================================

const _dialogForms = {};

document.addEventListener('DOMContentLoaded', function() {

    const el_cmd619 = document.getElementById('cmd619');
    if (el_cmd619) {
        el_cmd619.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPolNumSrch'] === 'function') {
                window.AccessMacros['mPolNumSrch']();
            }
        });
    }

    const el_cmd399 = document.getElementById('cmd399');
    if (el_cmd399) {
        el_cmd399.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['m2ndPg'] === 'function') {
                window.AccessMacros['m2ndPg']();
            }
        });
    }

    const el_cmd368 = document.getElementById('cmd368');
    if (el_cmd368) {
        el_cmd368.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mRmkRefl'] === 'function') {
                window.AccessMacros['mRmkRefl']();
            }
        });
    }

    const el_cmd378 = document.getElementById('cmd378');
    if (el_cmd378) {
        el_cmd378.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mOthPolDescRefl'] === 'function') {
                window.AccessMacros['mOthPolDescRefl']();
            }
        });
    }

    const el_cmd523 = document.getElementById('cmd523');
    if (el_cmd523) {
        el_cmd523.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mNxtData'] === 'function') {
                window.AccessMacros['mNxtData']();
            }
        });
    }

    const el_cmd524 = document.getElementById('cmd524');
    if (el_cmd524) {
        el_cmd524.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['m1stPg'] === 'function') {
                window.AccessMacros['m1stPg']();
            }
        });
    }

    const el_cmd649 = document.getElementById('cmd649');
    if (el_cmd649) {
        el_cmd649.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mRetToMenuFromInpScr'] === 'function') {
                window.AccessMacros['mRetToMenuFromInpScr']();
            }
        });
    }

});
