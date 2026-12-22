"""Build EmpowerHER_Online_Curriculum_Draft.docx from curriculum-draft.html.

Run from the docs folder:  python3 build_docx.py
Needs pandoc. Uses reference.docx for the styles (Arial, black headings, bordered tables).
"""
import re, subprocess, zipfile, tempfile, os

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'curriculum-draft.html')
OUT = os.path.join(HERE, 'EmpowerHER_Online_Curriculum_Draft.docx')
REF = os.path.join(HERE, 'reference.docx')

WIDTHS = [('At-home task', [20, 62, 18]), ('This week challenge', [22, 78]), ('Strategy', [28, 72]),
          ('Word', [21, 49, 30]), ('Skill', [19, 44, 37]), ('Item', [75, 25]), ('Money in', [34, 16, 34, 16])]

def prepare(html):
    html = re.sub(r'<style>.*?</style>|<title>.*?</title>', '', html, flags=re.S)
    html = html.replace('<span class="csb">', '<span data-custom-style="CSB Check">')
    html = html.replace('<span class="small">', '<span data-custom-style="Small Note">')
    html = re.sub(r'<p class="intro">(.*?)</p>', r'<div data-custom-style="Intro"><p>\1</p></div>', html, flags=re.S)
    def add_cols(m):
        head = m.group(3)
        n = head.count('<th')
        ws = next((w for key, w in WIDTHS if key in head), [100 // n] * n)
        cols = ''.join(f'<col width="{w}%">' for w in ws)
        return f'<table{m.group(1)}><colgroup>{cols}</colgroup>{m.group(2) or ""}<tr>{head}</tr>'
    html = re.sub(r'<table([^>]*)>\s*(<thead>)?\s*<tr>(.*?)</tr>', add_cols, html, flags=re.S)
    return re.sub(r'<th style="[^"]*">', '<th>', html)

def finish(path):
    z = zipfile.ZipFile(path)
    files = {n: z.read(n) for n in z.namelist()}
    z.close()
    d = files['word/document.xml'].decode()
    sect = ('<w:sectPr><w:footerReference w:type="default" r:id="rIdFtr1"/><w:pgSz w:w="11906" w:h="16838"/>'
            '<w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/></w:sectPr>')
    d = re.sub(r'<w:sectPr.*?</w:sectPr>|<w:sectPr\s*/>', '', d, flags=re.S).replace('</w:body>', sect + '</w:body>')
    d = re.sub(r'<w:tblW [^>]*/>', '<w:tblW w:w="5000" w:type="pct"/>', d)
    # rows never split across pages; header rows repeat
    d = re.sub(r'<w:tr>(?!\s*<w:trPr>)', '<w:tr><w:trPr><w:cantSplit/></w:trPr>', d)
    d = re.sub(r'<w:trPr>(?!<w:cantSplit/>)', '<w:trPr><w:cantSplit/>', d)
    # a little space after every table
    d = d.replace('</w:tbl>', '</w:tbl><w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="160" w:lineRule="exact"/></w:pPr></w:p>')
    files['word/document.xml'] = d.encode()
    R = '<w:rPr><w:color w:val="777777"/><w:sz w:val="16"/></w:rPr>'
    files['word/footer1.xml'] = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
        '<w:p><w:pPr><w:jc w:val="center"/></w:pPr>'
        f'<w:r>{R}<w:fldChar w:fldCharType="begin"/></w:r><w:r>{R}<w:instrText xml:space="preserve"> PAGE </w:instrText></w:r>'
        f'<w:r>{R}<w:fldChar w:fldCharType="separate"/></w:r><w:r>{R}<w:t>1</w:t></w:r><w:r>{R}<w:fldChar w:fldCharType="end"/></w:r>'
        '</w:p></w:ftr>').encode()
    files['word/_rels/document.xml.rels'] = files['word/_rels/document.xml.rels'].decode().replace(
        '</Relationships>', '<Relationship Id="rIdFtr1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/></Relationships>').encode()
    files['[Content_Types].xml'] = files['[Content_Types].xml'].decode().replace(
        '</Types>', '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/></Types>').encode()
    with zipfile.ZipFile(OUT, 'w', zipfile.ZIP_DEFLATED) as o:
        o.writestr('[Content_Types].xml', files.pop('[Content_Types].xml'))
        for n, b in files.items():
            if not n.endswith('/'):
                o.writestr(n, b)

with tempfile.TemporaryDirectory() as tmp:
    pre = os.path.join(tmp, 'pre.html')
    raw = os.path.join(tmp, 'raw.docx')
    open(pre, 'w').write(prepare(open(SRC).read()))
    subprocess.run(['pandoc', pre, '-f', 'html', '-t', 'docx', '--reference-doc', REF, '-o', raw], check=True)
    finish(raw)
print('Wrote', OUT)
