// ==========================================
// 画面固有のJavaScript: F_印刷確認画面
// ==========================================

const _dialogForms = {};

document.addEventListener('DOMContentLoaded', function() {

    const el_cmd5 = document.getElementById('cmd5');
    if (el_cmd5) {
        el_cmd5.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecPol'] === 'function') {
                window.AccessMacros['mPrtExecPol']();
            }
        });
    }

    const el_cmd7 = document.getElementById('cmd7');
    if (el_cmd7) {
        el_cmd7.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecStub'] === 'function') {
                window.AccessMacros['mPrtExecStub']();
            }
        });
    }

    const el_cmd8 = document.getElementById('cmd8');
    if (el_cmd8) {
        el_cmd8.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy1'] === 'function') {
                window.AccessMacros['mPrtExecCopy1']();
            }
        });
    }

    const el_cmd9 = document.getElementById('cmd9');
    if (el_cmd9) {
        el_cmd9.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mRetToMenuFromPrtConfScr'] === 'function') {
                window.AccessMacros['mRetToMenuFromPrtConfScr']();
            }
        });
    }

    const el_cmd26 = document.getElementById('cmd26');
    if (el_cmd26) {
        el_cmd26.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy2'] === 'function') {
                window.AccessMacros['mPrtExecCopy2']();
            }
        });
    }

    const el_cmd27 = document.getElementById('cmd27');
    if (el_cmd27) {
        el_cmd27.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy3'] === 'function') {
                window.AccessMacros['mPrtExecCopy3']();
            }
        });
    }

    const el_cmd29 = document.getElementById('cmd29');
    if (el_cmd29) {
        el_cmd29.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy4'] === 'function') {
                window.AccessMacros['mPrtExecCopy4']();
            }
        });
    }

    const el_cmd31 = document.getElementById('cmd31');
    if (el_cmd31) {
        el_cmd31.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy5'] === 'function') {
                window.AccessMacros['mPrtExecCopy5']();
            }
        });
    }

    const el_cmd36 = document.getElementById('cmd36');
    if (el_cmd36) {
        el_cmd36.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecPolStub'] === 'function') {
                window.AccessMacros['mPrtExecPolStub']();
            }
        });
    }

    const el_cmd38 = document.getElementById('cmd38');
    if (el_cmd38) {
        el_cmd38.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecPolStubCopy'] === 'function') {
                window.AccessMacros['mPrtExecPolStubCopy']();
            }
        });
    }

    const el_cmd39 = document.getElementById('cmd39');
    if (el_cmd39) {
        el_cmd39.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecPolStubCopy2'] === 'function') {
                window.AccessMacros['mPrtExecPolStubCopy2']();
            }
        });
    }

    const el_cmd40 = document.getElementById('cmd40');
    if (el_cmd40) {
        el_cmd40.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy10'] === 'function') {
                window.AccessMacros['mPrtExecCopy10']();
            }
        });
    }

    const el_btnProvPrt = document.getElementById('btnProvPrt');
    if (el_btnProvPrt) {
        el_btnProvPrt.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecProvPrt'] === 'function') {
                window.AccessMacros['mPrtExecProvPrt']();
            }
        });
    }

});
