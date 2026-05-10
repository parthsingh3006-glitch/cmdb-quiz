import re
import json

with open("questions_raw.txt", "r", encoding="utf-8") as f:
    text = f.read()

# Split by Question X or Question X of 75
chunks = re.split(r'Question \d+(?: of 75)?(?::)?', text)

questions = []
for i, chunk in enumerate(chunks):
    chunk = chunk.strip()
    if not chunk: continue
    
    q_dict = {
        "id": i,
        "text": "",
        "options": [],
        "correct": "",
        "type": "single"
    }
    
    # Try different correct answer markers
    correct_marker = None
    if "Correct Answer:" in chunk:
        correct_marker = "Correct Answer:"
    elif "Correct Answers:" in chunk:
        correct_marker = "Correct Answers:"
        q_dict["type"] = "multiple"
    elif "Correct Matching:" in chunk:
        correct_marker = "Correct Matching:"
        q_dict["type"] = "matching"
    elif "Correct Answer " in chunk:
        correct_marker = "Correct Answer "
    elif "Correct Answer" in chunk:
        correct_marker = "Correct Answer"
    elif "Correct Answers" in chunk:
        correct_marker = "Correct Answers"
        q_dict["type"] = "multiple"
        
    if correct_marker:
        parts = chunk.split(correct_marker)
        q_dict["correct"] = parts[1].strip()
        rest = parts[0]
        
        # Determine options marker
        opts_marker = None
        if "Options:" in rest:
            opts_marker = "Options:"
        elif "Answers:" in rest:
            opts_marker = "Answers:"
        elif "Options include:" in rest:
            opts_marker = "Options include:"
            
        if opts_marker:
            q_parts = rest.split(opts_marker)
            q_dict["text"] = q_parts[0].replace("Question:", "").strip()
            raw_options = q_parts[1].strip().split('\n')
            opts = [o.strip() for o in raw_options if o.strip()]
            q_dict["options"] = opts
        else:
            q_dict["text"] = rest.replace("Question:", "").strip()
            # If no options, but type is single, see if we can extract options from lines
            lines = [l.strip() for l in q_dict["text"].split("\n") if l.strip()]
            new_text_lines = []
            opts = []
            for l in lines:
                if re.match(r'^[A-E]\.', l) or re.match(r'^[A-E]$', l):
                    opts.append(l)
                else:
                    new_text_lines.append(l)
            if opts:
                 q_dict["text"] = "\n".join(new_text_lines)
                 q_dict["options"] = opts
    else:
        # Fallback for weird questions like 74 which is a table
        q_dict["text"] = chunk
        q_dict["type"] = "text"
        
    questions.append(q_dict)

with open("questions.js", "w", encoding="utf-8") as f:
    f.write("const quizData = " + json.dumps(questions, indent=2) + ";")
print(f"Parsed {len(questions)} questions.")
