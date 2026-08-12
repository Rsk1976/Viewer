with open('.next/server/chunks/ssr/_07ihl91._.js', encoding='utf-8', errors='ignore') as f:
    text = f.read()
pos = text.find('"PyBaMM SPM')
with open('scratch_extract3.txt', 'w', encoding='utf-8') as out:
    out.write(text[pos:pos+4000])
