// ===============================
// 🔒 Website Protection Script
// Author: Suraj Web Tech 😎
// ===============================

// ❌ Right Click Disable
document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
});

// ❌ Text Selection Disable
document.addEventListener("selectstart", function (e) {
    e.preventDefault();
});

// ❌ Drag Disable (Images, Text)
document.addEventListener("dragstart", function (e) {
    e.preventDefault();
});

// ❌ Keyboard Shortcuts Disable
document.addEventListener("keydown", function (e) {

    // Ctrl + C, Ctrl + X, Ctrl + V, Ctrl + U, Ctrl + S, Ctrl + A
    if (e.ctrlKey && (
        e.key === "c" ||
        e.key === "x" ||
        e.key === "v" ||
        e.key === "u" ||
        e.key === "s" ||
        e.key === "a"
    )) {
        e.preventDefault();
    }

    // F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
    if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && (
            e.key === "I" ||
            e.key === "J" ||
            e.key === "C"
        ))
    ) {
        e.preventDefault();
    }
});

// ❌ Disable View Source (Right Click fallback)
document.addEventListener("mousedown", function (e) {
    if (e.button === 2) {
        e.preventDefault();
    }
});

// 🕵️ DevTools Detection (Basic)
setInterval(function () {
    if (
        window.outerWidth - window.innerWidth > 200 ||
        window.outerHeight - window.innerHeight > 200
    ) {
        document.body.innerHTML = `
            <div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;">
                <h1>🚫 Access Denied</h1>
            </div>
        `;
    }
}, 1000);

// ❌ Disable Print
window.addEventListener("beforeprint", function (e) {
    e.preventDefault();
});

// ❌ Disable Copy Event
document.addEventListener("copy", function (e) {
    e.preventDefault();
});

// ❌ Disable Cut Event
document.addEventListener("cut", function (e) {
    e.preventDefault();
});

// ❌ Disable Paste Event
document.addEventListener("paste", function (e) {
    e.preventDefault();
});

// 🔒 Console Warning
console.log("%cStop!", "color:red;font-size:40px;font-weight:bold;");
console.log("%cThis website is protected.", "font-size:16px;");








