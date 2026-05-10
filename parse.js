const fs = require('fs');

const text = fs.readFileSync('questions_raw.txt', 'utf8');

const chunks = text.split(/Question \d+(?: of 75)?(?::)?/g);
const questions = [];

let id = 1;

for (let chunk of chunks) {
    chunk = chunk.trim();
    if (!chunk) continue;

    let qObj = {
        id: id++,
        text: "",
        options: [],
        correct: "",
        type: "single"
    };

    let correctMarker = null;
    if (chunk.includes("Correct Answer:")) {
        correctMarker = "Correct Answer:";
    } else if (chunk.includes("Correct Answers:")) {
        correctMarker = "Correct Answers:";
        qObj.type = "multiple";
    } else if (chunk.includes("Correct Matching:")) {
        correctMarker = "Correct Matching:";
        qObj.type = "matching";
    } else if (chunk.includes("Correct Answer ")) {
        correctMarker = "Correct Answer ";
    } else if (chunk.includes("Correct Answer")) {
        correctMarker = "Correct Answer";
    } else if (chunk.includes("Correct Answers")) {
        correctMarker = "Correct Answers";
        qObj.type = "multiple";
    }

    if (correctMarker) {
        const parts = chunk.split(correctMarker);
        qObj.correct = parts[1].trim();
        const rest = parts[0];

        let optsMarker = null;
        if (rest.includes("Options:")) {
            optsMarker = "Options:";
        } else if (rest.includes("Answers:")) {
            optsMarker = "Answers:";
        } else if (rest.includes("Options include:")) {
            optsMarker = "Options include:";
        }

        if (optsMarker) {
            const qParts = rest.split(optsMarker);
            qObj.text = qParts[0].replace("Question:", "").trim();
            const rawOpts = qParts[1].trim().split('\n');
            qObj.options = rawOpts.map(o => o.trim()).filter(o => o);
        } else {
            qObj.text = rest.replace("Question:", "").trim();
            const lines = qObj.text.split('\n').map(l => l.trim()).filter(l => l);
            const newTextLines = [];
            const opts = [];
            for (const l of lines) {
                if (/^[A-E]\./.test(l) || /^[A-E]$/.test(l)) {
                    opts.push(l);
                } else if (/^\•/.test(l) && qObj.type !== 'matching') {
                    opts.push(l);
                } else {
                    newTextLines.push(l);
                }
            }
            if (opts.length > 0) {
                qObj.text = newTextLines.join('\n');
                qObj.options = opts;
            }
        }
    } else {
        qObj.text = chunk;
        qObj.type = "text";
    }

    questions.push(qObj);
}

fs.writeFileSync('questions.js', 'const quizData = ' + JSON.stringify(questions, null, 2) + ';\n');
console.log(`Parsed ${questions.length} questions.`);
