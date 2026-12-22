// ==========================================
// 画面固有のJavaScript: F_入力画面
// ==========================================

const _dialogForms = {};

document.addEventListener('DOMContentLoaded', function() {

    const el_cmd773 = document.getElementById('cmd773');
    if (el_cmd773) {
        el_cmd773.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPolNumSrch'] === 'function') {
                window.AccessMacros['mPolNumSrch']();
            }
        });
    }

    const el_pg2 = document.getElementById('pg2');
    if (el_pg2) {
        el_pg2.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['m2ndPg'] === 'function') {
                window.AccessMacros['m2ndPg']();
            }
        });
    }

    const el_cmd790 = document.getElementById('cmd790');
    if (el_cmd790) {
        el_cmd790.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['m3rdPg'] === 'function') {
                window.AccessMacros['m3rdPg']();
            }
        });
    }

    const el_cmd739 = document.getElementById('cmd739');
    if (el_cmd739) {
        el_cmd739.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mInsObjRefl'] === 'function') {
                window.AccessMacros['mInsObjRefl']();
            }
        });
    }

    const el_pg1 = document.getElementById('pg1');
    if (el_pg1) {
        el_pg1.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['m3rdPg'] === 'function') {
                window.AccessMacros['m3rdPg']();
            }
        });
    }

    const el_cmd482 = document.getElementById('cmd482');
    if (el_cmd482) {
        el_cmd482.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['m1stPg'] === 'function') {
                window.AccessMacros['m1stPg']();
            }
        });
    }

    const el_optClsRefl = document.getElementById('optClsRefl');
    if (el_optClsRefl) {
        el_optClsRefl.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mOptClsRefl'] === 'function') {
                window.AccessMacros['mOptClsRefl']();
            }
        });
    }

    const el_cmd670 = document.getElementById('cmd670');
    if (el_cmd670) {
        el_cmd670.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mRmkColRefl'] === 'function') {
                window.AccessMacros['mRmkColRefl']();
            }
        });
    }

    const el_cmd639 = document.getElementById('cmd639');
    if (el_cmd639) {
        el_cmd639.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mNxtDataInp'] === 'function') {
                window.AccessMacros['mNxtDataInp']();
            }
        });
    }

    const el_cmd711 = document.getElementById('cmd711');
    if (el_cmd711) {
        el_cmd711.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['m2ndPg'] === 'function') {
                window.AccessMacros['m2ndPg']();
            }
        });
    }

    const el_cmd712 = document.getElementById('cmd712');
    if (el_cmd712) {
        el_cmd712.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['m1stPg'] === 'function') {
                window.AccessMacros['m1stPg']();
            }
        });
    }

    const el_retToMenu1 = document.getElementById('retToMenu1');
    if (el_retToMenu1) {
        el_retToMenu1.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mRetToMenuFromInpScr'] === 'function') {
                window.AccessMacros['mRetToMenuFromInpScr']();
            }
        });
    }

});
