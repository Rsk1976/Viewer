import re

with open('.next/server/chunks/ssr/_07ihl91._.js', encoding='utf-8', errors='ignore') as f:
    text = f.read()

pos = text.find('200kg gross weight scooter')
if pos != -1:
    start = max(0, pos - 1000)
    end = min(len(text), pos + 5000)
    
    with open('scratch_context.txt', 'w', encoding='utf-8') as out:
        out.write(text[start:end])
    print("Context extracted.")
else:
    print("Not found.")
