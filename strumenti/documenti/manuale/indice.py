# Ricostruisce l'indice (campo TOC) con 3 livelli stilizzati e numeri di pagina; aggiunge piè di pagina numerato.
# Uso: indice.py file.docx [pagine.json]
import sys, os, json, copy, docx
from docx.oxml import parse_xml
from docx.oxml.ns import qn, nsdecls
p=sys.argv[1]; pages=json.load(open(sys.argv[2])) if len(sys.argv)>2 else {}
d=docx.Document(p); body=d.element.body; st=d.styles.element
W='http://schemas.openxmlformats.org/wordprocessingml/2006/main'
TAB=9290
def style(sid,name,ppr,rpr):
    for s in st.findall(qn('w:style')):
        if s.get(qn('w:styleId'))==sid: st.remove(s)
    st.append(parse_xml(f'<w:style {nsdecls("w")} w:type="paragraph" w:styleId="{sid}"><w:name w:val="{name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="39"/><w:unhideWhenUsed/><w:pPr>{ppr}</w:pPr><w:rPr>{rpr}</w:rPr></w:style>'))
F='<w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>'
style('TOC1','toc 1',f'<w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="E8CFC2"/></w:pBdr><w:tabs><w:tab w:val="right" w:pos="{TAB}"/></w:tabs><w:spacing w:before="280" w:after="80"/><w:ind w:left="0"/>',F+'<w:b/><w:caps/><w:color w:val="C15F3C"/><w:sz w:val="24"/>')
style('TOC2','toc 2',f'<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="{TAB}"/></w:tabs><w:spacing w:before="100" w:after="20"/><w:ind w:left="284"/>',F+'<w:b/><w:color w:val="1F1E1D"/><w:sz w:val="22"/>')
style('TOC3','toc 3',f'<w:tabs><w:tab w:val="right" w:leader="dot" w:pos="{TAB}"/></w:tabs><w:spacing w:before="0" w:after="0"/><w:ind w:left="851"/>',F+'<w:color w:val="595959"/><w:sz w:val="19"/>')
style('TOCHeading','TOC Heading','<w:pageBreakBefore/><w:spacing w:before="0" w:after="240"/><w:jc w:val="left"/>',F+'<w:b/><w:color w:val="C15F3C"/><w:sz w:val="44"/>')
# raccogli titoli
heads=[]; prev=None
for el in body:
    if el.tag==qn('w:bookmarkStart'): prev=el.get(qn('w:name')); continue
    if el.tag==qn('w:p'):
        ps=el.find('./w:pPr/w:pStyle',{'w':W})
        if ps is not None and ps.get(qn('w:val')) in ('Heading1','Heading2','Heading3'):
            txt=''.join(t.text or '' for t in el.iter(qn('w:t')))
            heads.append((int(ps.get(qn('w:val'))[-1]),txt,prev))
    prev=None
def esc(s): return s.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;')
paras=[]
for i,(lv,txt,bm) in enumerate(heads):
    pg=str(pages.get(str(i),''))
    num=f'<w:r><w:tab/></w:r><w:r>{"<w:rPr><w:b/></w:rPr>" if lv<3 else ""}<w:t>{pg}</w:t></w:r>' if lv>1 else (f'<w:r><w:tab/></w:r><w:r><w:t>{pg}</w:t></w:r>')
    inner=f'<w:r><w:t xml:space="preserve">{esc(txt)}</w:t></w:r>{num}'
    paras.append(f'<w:p {nsdecls("w")}><w:pPr><w:pStyle w:val="TOC{lv}"/></w:pPr>{inner}</w:p>')
sdt=body.find('.//'+qn('w:sdtContent'))
if sdt is None: sys.exit('indice gia statico')
for c in list(sdt)[1:]: sdt.remove(c)
# indice statico: voci già scritte, nessun campo da aggiornare
ps=[parse_xml(x) for x in paras]
for x in ps: sdt.append(x)
outer=sdt.getparent(); body.remove(outer)
# posizione: dopo la premessa, subito prima della Parte I
target=None
for el in body:
    if el.tag==qn('w:p'):
        ps_=el.find('./w:pPr/w:pStyle',{'w':W})
        if ps_ is not None and ps_.get(qn('w:val'))=='Heading1' and ''.join(t.text or '' for t in el.iter(qn('w:t'))).startswith('Parte I '):
            target=el; break
prevb=target.getprevious()
if prevb is not None and prevb.tag==qn('w:bookmarkStart'): target=prevb
idx=list(body).index(target)
for k,c in enumerate(list(sdt)): body.insert(idx+k,c)
# piè di pagina con indirizzo del sito e numero, niente in copertina (l'indirizzo è già nell'immagine)
sec=d.sections[0]; sec.different_first_page_header_footer=True
fp=sec.footer.paragraphs[0]; fp.clear(); fp.alignment=1
radice=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','..')
sito=json.load(open(os.path.join(radice,'sito.json'),encoding='utf-8'))['indirizzo'].rstrip('/')
rid=sec.footer.part.relate_to(sito+'/','http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink',is_external=True)
GRIGIO='<w:rPr><w:color w:val="808080"/><w:sz w:val="18"/></w:rPr>'
fp._p.append(parse_xml(f'<w:hyperlink {nsdecls("w","r")} r:id="{rid}"><w:r>{GRIGIO}<w:t>{esc(sito.split("//")[-1])}</w:t></w:r></w:hyperlink>'))
fp._p.append(parse_xml(f'<w:r {nsdecls("w")}>{GRIGIO}<w:t xml:space="preserve">  ·  </w:t></w:r>'))
for x in ('<w:r><w:fldChar w:fldCharType="begin"/></w:r>','<w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r>','<w:r><w:fldChar w:fldCharType="separate"/></w:r>','<w:r><w:t>1</w:t></w:r>','<w:r><w:fldChar w:fldCharType="end"/></w:r>'):
    r=parse_xml(x.replace('<w:r>',f'<w:r {nsdecls("w")}><w:rPr><w:color w:val="808080"/><w:sz w:val="18"/></w:rPr>',1)); fp._p.append(r)
d.save(p)
json.dump([h[1] for h in heads],open(p+'.heads.json','w'))
print('voci indice:',len(heads))
