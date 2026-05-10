const fs = require('fs');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;

const html = fs.readFileSync('ServiceNow_Data_Foundation_Dump.html', 'utf8');

const dom = new JSDOM(html, { runScripts: 'dangerously' });

dom.window.onerror = function(msg, source, lineno, colno, error) {
    console.error("Caught error:", msg, error);
};

dom.window.document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log("DOMContentLoaded fired.");
        const startBtn = dom.window.document.getElementById('start-btn');
        if (startBtn) {
            console.log("Found start-btn. Clicking...");
            startBtn.click();
            const quizArea = dom.window.document.getElementById('quiz-area');
            console.log("quizArea classes after click:", quizArea.className);
        } else {
            console.log("start-btn not found!");
        }
    } catch(e) {
        console.error("Error during execution:", e);
    }
});
