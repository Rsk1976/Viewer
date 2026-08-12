import re
import json

def extract():
    try:
        with open('.next/server/chunks/ssr/_07ihl91._.js', encoding='utf-8', errors='ignore') as f:
            text = f.read()
    except Exception as e:
        print(f"Error reading file: {e}")
        return

    # Look for the scenario object
    # In compiled Next.js output, it might look like `intent:{humanStatement:"A 200kg...`
    match = re.search(r'(\{(?:\"intent\"|intent)\s*:\s*\{.*?\}(?=\s*,\s*\"?l6ToL5\"?|\s*,\s*l6ToL5).*?\}\s*\}\s*\})\s*[,;\}]', text, re.DOTALL)
    
    if match:
        data = match.group(1)
        print("FOUND MATCH, LENGTH:", len(data))
        with open('scratch_scenario_extract.txt', 'w', encoding='utf-8') as out:
            out.write(data)
    else:
        print("NOT FOUND")

extract()
