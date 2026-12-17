# Inserisce la copertina a tutta pagina come prima pagina del documento
import sys, os, docx, copy
from docx.shared import Emu
from docx.oxml.ns import qn
from docx.oxml import parse_xml
from docx.enum.text import WD_BREAK
p=sys.argv[1]; img=os.path.join(os.path.dirname(os.path.abspath(__file__)),'copertina.png')
d=docx.Document(p); body=d.element.body
W,H=7560310,10692130
par=d.add_paragraph(); run=par.add_run(); run.add_picture(img,width=Emu(W),height=Emu(H))
run.add_break(WD_BREAK.PAGE)
inline=run._r.find('.//'+qn('wp:inline'))
graphic=inline.find(qn('a:graphic')); docPr=inline.find(qn('wp:docPr'))
anchor=parse_xml(f'''<wp:anchor xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="0" behindDoc="1" locked="1" layoutInCell="1" allowOverlap="1">
<wp:simplePos x="0" y="0"/><wp:positionH relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionH><wp:positionV relativeFrom="page"><wp:posOffset>0</wp:posOffset></wp:positionV>
<wp:extent cx="{W}" cy="{H}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:wrapNone/></wp:anchor>''')
anchor.append(copy.deepcopy(docPr))
anchor.append(parse_xml('<wp:cNvGraphicFramePr xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"/>'))
anchor.append(graphic)
inline.getparent().replace(inline,anchor)
body.remove(par._p); body.insert(0,par._p)
d.save(p)
