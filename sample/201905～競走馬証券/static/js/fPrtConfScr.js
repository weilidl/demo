// ==========================================
// 画面固有のJavaScript: F_印刷確認画面
// ==========================================

const _dialogForms = {};

document.addEventListener('DOMContentLoaded', function() {

    const el_cmd30 = document.getElementById('cmd30');
    if (el_cmd30) {
        el_cmd30.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecPolStub'] === 'function') {
                window.AccessMacros['mPrtExecPolStub']();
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

    const el_cmd34 = document.getElementById('cmd34');
    if (el_cmd34) {
        el_cmd34.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mRetToMenuFromPrtConfScr'] === 'function') {
                window.AccessMacros['mRetToMenuFromPrtConfScr']();
            }
        });
    }

    const el_cmd35 = document.getElementById('cmd35');
    if (el_cmd35) {
        el_cmd35.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecPol'] === 'function') {
                window.AccessMacros['mPrtExecPol']();
            }
        });
    }

    const el_cmd36 = document.getElementById('cmd36');
    if (el_cmd36) {
        el_cmd36.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecStub'] === 'function') {
                window.AccessMacros['mPrtExecStub']();
            }
        });
    }

    const el_cmd37 = document.getElementById('cmd37');
    if (el_cmd37) {
        el_cmd37.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy2'] === 'function') {
                window.AccessMacros['mPrtExecCopy2']();
            }
        });
    }

    const el_cmd38 = document.getElementById('cmd38');
    if (el_cmd38) {
        el_cmd38.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy3'] === 'function') {
                window.AccessMacros['mPrtExecCopy3']();
            }
        });
    }

    const el_cmd39 = document.getElementById('cmd39');
    if (el_cmd39) {
        el_cmd39.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy4'] === 'function') {
                window.AccessMacros['mPrtExecCopy4']();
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

    const el_cmd41 = document.getElementById('cmd41');
    if (el_cmd41) {
        el_cmd41.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecPolStubCopy'] === 'function') {
                window.AccessMacros['mPrtExecPolStubCopy']();
            }
        });
    }

    const el_cmd42 = document.getElementById('cmd42');
    if (el_cmd42) {
        el_cmd42.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecCopy1'] === 'function') {
                window.AccessMacros['mPrtExecCopy1']();
            }
        });
    }

    const el_cmd43 = document.getElementById('cmd43');
    if (el_cmd43) {
        el_cmd43.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecPolStubCopy2'] === 'function') {
                window.AccessMacros['mPrtExecPolStubCopy2']();
            }
        });
    }

    const el_cmd44 = document.getElementById('cmd44');
    if (el_cmd44) {
        el_cmd44.addEventListener('click', function(e) {
            e.preventDefault();
            if (typeof window.AccessMacros['mPrtExecPolCopy'] === 'function') {
                window.AccessMacros['mPrtExecPolCopy']();
            }
        });
    }

});
