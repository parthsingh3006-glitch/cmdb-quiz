import os
import re

def bundle():
    base_dir = r"c:\Users\parth\OneDrive\Desktop\NEW Workspace\cmdb_quiz"
    index_path = os.path.join(base_dir, "index.html")
    styles_path = os.path.join(base_dir, "styles.css")
    questions_path = os.path.join(base_dir, "questions.js")
    script_path = os.path.join(base_dir, "script.js")
    out_path = os.path.join(base_dir, "ServiceNow_Data_Foundation_Dump.html")

    with open(index_path, 'r', encoding='utf-8') as f:
        html = f.read()

    with open(styles_path, 'r', encoding='utf-8') as f:
        css = f.read()
        
    with open(questions_path, 'r', encoding='utf-8') as f:
        questions_js = f.read()

    with open(script_path, 'r', encoding='utf-8') as f:
        script_js = f.read()

    # Replace <link rel="stylesheet" href="styles.css"> with <style>...</style>
    style_tag = f"<style>\n{css}\n</style>"
    html = re.sub(r'<link[^>]*href="styles\.css"[^>]*>', style_tag, html)

    # Instead of replacing specific script tags, let's just find and replace them directly
    script_bundle = f"<script>\n{questions_js}\n{script_js}\n</script>"
    
    html = html.replace('<script src="questions.js"></script>', '')
    html = html.replace('<script src="script.js"></script>', script_bundle)

    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(html)
        
    print(f"Successfully generated standalone file: {out_path}")

if __name__ == "__main__":
    bundle()
