# Ícones originais dos 32 heróis, no estilo comum de consoles/icone.py: um símbolo grande na cor do herói.
# Objetos, gestos e poderes, sem rosto, uniforme, logo ou arte oficial.
# Uso: python3 marvel/art.py marvel/img [carta ...]
import sys, math, random, pathlib
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parent.parent/"consoles"))
from icone import *
from icone import bolt
S={}
def scene(f): S[f.__name__[1:]]=f; return f
def ring(c,x,y,rx,ry,q,w=1): c.d.ellipse([x-rx,y-ry,x+rx,y+ry],outline=q,width=w)
def punho(c,q,l,d,x=48,y=34,f=1.0,pulso=None): # punho fechado, visto de frente; x,y é o centro dos dedos
    P=lambda *a:[(x+i*f,y+j*f) for i,j in a]; R=lambda a,b,w,h,k:c.d.rounded_rectangle([x+a*f,y+b*f,x+(a+w)*f,y+(b+h)*f],radius=3*f,fill=k)
    c.p(P((-15,8),(15,8),(12,30),(-12,30)),d); c.p(P((-15,8),(7,8),(5,30),(-12,30)),q)
    R(-20,-6,40,22,d); R(-20,-6,37,19,q)
    for k in range(4): R(-20+k*10,-17,9,22,d); R(-20+k*10,-17,8,19,q); R(-18+k*10,-16,4,6,l)
    R(-21,4,30,11,d); R(-21,4,29,9,q); R(-19,5,16,3,l)
    if pulso: c.p(P((-15,23),(15,23),(16,32),(-16,32)),pulso)
def chama(c,x,y,w,h,cores):
    for k,q in zip((1,.7,.4),cores):
        a,b=w*k/2,h*k; c.p([(x-a*.5,y),(x-a,y-b*.3),(x-a*.9,y-b*.62),(x-a*.5,y-b*.48),(x-a*.25,y-b*.8),(x+a*.1,y-b),(x+a*.3,y-b*.62),(x+a*.65,y-b*.78),(x+a,y-b*.35),(x+a*.5,y)],q)

@scene
def _1a(): # Homem de Ferro: manopla vermelha e dourada com a palma acesa
    c=Icone(); r,l,d,g,gl="#d8262e","#ff7468","#8f1018","#ffc928","#fff0a0"
    for x,t in((30,15),(40,8),(50,7),(60,13)): c.d.rounded_rectangle([x,t,x+8,38],3,fill=g); c.r(x+1,t+2,2,20,gl); c.r(x,t+12,9,2,"#b87a00"); c.r(x,t+20,9,2,"#b87a00")
    c.p([(68,34),(75,26),(81,30),(74,46),(66,52)],g); c.p([(28,30),(70,30),(70,50),(62,58),(36,58),(28,50)],r); c.p([(62,30),(70,30),(70,50),(62,58),(56,58)],d); c.r(30,31,28,2,l)
    c.r(34,58,30,9,g); c.r(34,61,30,2,"#b87a00"); c.e(48,43,10,10,"#ffffff"); c.e(48,43,8,8,"#5fd8ff"); c.e(48,43,5,5,"#ffffff"); return pronto(c,"#7a0f16","#9c1820")
@scene
def _1b(): # Thor: martelo de guerra e raio
    c=Icone(); bolt(c,74,30,1.15)
    c.p([(38,30),(45,30),(31,66),(24,64)],"#8a5426"); c.p([(38,30),(41,30),(27,65),(24,64)],"#c98a4b"); [c.l([(36-k*4,38+k*9),(43-k*4,41+k*9)],"#4a2a12",2) for k in range(3)]
    c.p([(16,12),(22,5),(58,18),(61,27),(55,38),(19,26)],"#7f90aa"); c.p([(16,12),(22,5),(58,18),(53,25)],"#dfe8f4"); c.p([(53,25),(58,18),(61,27),(55,38)],"#58677f"); c.p([(32,15),(39,18),(40,33),(31,30)],"#ffc928"); c.p([(30,8),(38,11),(39,20),(32,17)],"#fff0a0"); return pronto(c,"#1d4fb0","#2b66d0")
@scene
def _1c(): # Hulk: punho verde
    c=Icone(); punho(c,"#5fc83a","#b6f27a","#2f8a24",48,28,1.2)
    c.p([(30,57),(66,57),(70,68),(64,65),(60,70),(54,65),(48,70),(42,65),(36,70),(32,65),(26,68)],"#8a3fc0"); c.r(31,58,20,2,"#c48af0"); return pronto(c,"#14501f","#1d6a2b")
@scene
def _1d(): # Capitão América: escudo de brasão em azul, branco e vermelho
    c=Icone(); m=[(22,10),(48,6),(74,10),(73,38),(64,54),(48,67),(32,54),(23,38)]
    c.p(m,"#f4f6f8"); mask=c.i.getchannel("A")
    for x in(22,38,54,70): c.r(x-1,6,8,62,"#e0262e")
    c.r(70,6,6,62,"#a81820"); c.r(20,4,58,23,"#1f4fb8"); c.r(20,4,58,3,"#6f9cf0"); c.i.putalpha(mask)
    for x in(32,48,64): star(c,x,17,6,"#ffffff")
    c.r(22,27,52,2,"#ffffff"); c.i.putalpha(mask); return pronto(c,"#12307a","#1c4298")
@scene
def _2a(): # Viúva Negra: aranha preta
    c=Icone(); k,h="#1b1c26","#5c6078"
    for s in(1,-1):
        X=lambda a:48+s*a
        for p in([(6,26),(18,14),(24,4)],[(7,29),(24,24),(33,14)],[(7,33),(25,38),(33,52)],[(6,36),(18,50),(22,66)]): c.l([(X(a),b) for a,b in p],k,4); c.l([(X(a),b-1) for a,b in p[:2]],h,1)
    c.e(48,27,8,8,k); c.e(48,48,14,17,k); c.e(43,41,4,6,h); c.e(45,24,2,2,h); c.e(48,52,5,6,"#ff2a3a"); c.e(47,50,2,2,"#ff9aa0"); return pronto(c,"#a8141f","#c4202c",halo="#ff9a9a")
@scene
def _2b(): # Gavião Arqueiro: arco roxo e flecha
    c=Icone(); c.d.arc([10,3,62,69],-78,78,fill="#7a2fc0",width=6); c.d.arc([12,5,60,67],-74,74,fill="#c88aff",width=2); c.r(58,29,6,14,"#3a1660")
    c.l([(41,5),(24,36),(41,67)],"#ffffff",2); c.r(18,35,58,3,"#e8c88a"); c.p([(74,28),(88,36),(74,44),(77,36)],"#dfe8f4"); c.p([(77,36),(88,36),(74,44)],"#8fa0b8"); c.p([(10,28),(20,35),(20,38),(10,45),(14,36)],"#ffd23f"); return pronto(c,"#3c1a6a","#4f2688")
@scene
def _2c(): # Feiticeira Escarlate: magia vermelha sobre a mão
    c=Icone(); c.e(48,25,19,19,"#d8143c"); c.e(48,25,15,15,"#8f0a2c")
    for p in(0,2.09,4.18): c.l([(48+math.cos(p+t*.28)*t*1.45,25+math.sin(p+t*.28)*t*1.45) for t in range(12)],"#ff6a88",3)
    c.e(48,25,5,5,"#ffffff"); [c.p([(x,y-4),(x+2,y),(x,y+4),(x-2,y)],"#ff8aa0") for x,y in((22,14),(75,16),(78,36),(18,36))]
    q,d,l="#e8324a","#9c1230","#ff8a90"; [c.limb(p,q,7) for p in([(38,58),(28,52),(22,45)],[(40,56),(35,50)],[(54,56),(63,50)],[(58,58),(69,52),(75,45)])]; c.p([(30,54),(66,54),(62,68),(36,68)],q); c.p([(56,54),(66,54),(62,68),(54,68)],d); c.r(34,55,18,2,l); return pronto(c,"#4a0a24","#620f30")
@scene
def _2d(): # Visão: pedra amarela com raios
    c=Icone()
    for k in range(8): a=k*math.pi/4+.39; c.p([(48+math.cos(a-.09)*25,36+math.sin(a-.09)*23),(48+math.cos(a)*35,36+math.sin(a)*32),(48+math.cos(a+.09)*25,36+math.sin(a+.09)*23)],"#fff3a8")
    o=[(48,12),(64,24),(64,48),(48,60),(32,48),(32,24)]; c.p(o,"#a8202c"); g=lambda k:[(48+(x-48)*k,36+(y-36)*k) for x,y in o]; G=g(.78); c.p(G,"#ffc21f"); I=g(.4)
    c.p([G[5],G[0],I[0],I[5]],"#fff3a8"); c.p([G[0],G[1],I[1],I[0]],"#ffe15a"); c.p([G[2],G[3],I[3],I[2]],"#c87a00"); c.p([G[1],G[2],I[2],I[1]],"#e89a08"); c.p(I,"#ffdc4a"); c.r(44,30,3,5,"#ffffff"); return pronto(c,"#0f6a4a","#18835c")
@scene
def _3a(): # Pantera Negra: pata preta com garras de prata
    c=Icone(); k,h="#1a1a26","#4c4a66"
    for x,y,a in((24,28,-4),(39,17,-2),(57,17,2),(72,28,4)): c.p([(x-4,y-5),(x+a,y-16),(x+4,y-5)],"#e8eef8"); c.p([(x+1,y-5),(x+a,y-16),(x+4,y-5)],"#98a4bc"); c.e(x,y,7,9,k); c.e(x-2,y-3,2,3,h)
    c.p([(30,46),(38,34),(48,31),(58,34),(66,46),(70,56),(62,65),(48,61),(34,65),(26,56)],k); c.e(33,57,7,8,k); c.e(63,57,7,8,k); c.l([(34,45),(41,37),(48,35)],h,2); c.e(48,49,8,6,"#8a4af0"); c.e(46,47,3,2,"#d0b0ff"); return pronto(c,"#4a2a9a","#5d3ab8",halo="#c8a8ff")
@scene
def _3b(): # Capitã Marvel: punho envolto em energia dourada
    c=Icone(); c.p([(48,2),(56,10),(68,4),(70,16),(84,18),(77,29),(88,38),(76,45),(78,60),(64,60),(60,69),(36,69),(32,60),(18,60),(20,45),(8,38),(19,29),(12,18),(26,16),(28,4),(40,10)],"#ffb51f"); c.p([(48,9),(55,15),(65,11),(67,21),(76,24),(71,33),(77,40),(69,48),(67,60),(29,60),(27,48),(19,40),(25,33),(20,24),(29,21),(31,11),(41,15)],"#fff0a0")
    punho(c,"#e0303a","#ff9488","#9c1622",48,33,.95); c.r(34,60,28,8,"#1f4fb8"); c.r(34,60,28,2,"#ffc928"); return pronto(c,"#142a70","#1e3a8c")
@scene
def _3c(): # Homem-Formiga: formiga vermelha
    c=Icone(); k,h,d="#d8262e","#ff8a78","#8f1018"
    for x,a in((43,-10),(49,-1),(55,9)): c.l([(x,38),(x+a,30),(x+a*1.7,62)],d,3)
    c.e(26,36,16,12,k); c.e(22,31,7,4,h); [c.l([(x,27),(x-1,46)],d,2) for x in(27,35)]; c.e(49,38,8,6,k); c.e(47,36,4,2,h); c.e(69,32,11,10,k); c.e(66,27,5,3,h); c.e(73,31,3,4,"#16161e"); c.r(72,29,2,2,"#ffffff"); c.l([(72,23),(78,12),(87,10)],d,3); c.l([(66,23),(66,11),(74,5)],d,3); c.l([(78,38),(85,42),(80,46)],d,3); return pronto(c,"#56627a","#69778f")
@scene
def _3d(): # Doutor Estranho: mandala mágica dourada
    c=Icone(); o,l="#ff9a1f","#ffe08a"; c.e(48,36,31,31,"#7a2a10"); ring(c,48,36,31,31,o,4); ring(c,48,36,28,28,l,1); ring(c,48,36,22,22,o,2)
    for a in(0,math.pi/4): c.l([(48+21*math.cos(a+k*math.pi/2),36+21*math.sin(a+k*math.pi/2)) for k in range(5)],l,2)
    c.e(48,36,9,9,o); c.e(48,36,6,6,"#ffffff"); [c.e(48+25.5*math.cos(k*math.pi/4),36+25.5*math.sin(k*math.pi/4),1.5,1.5,"#ffffff") for k in range(8)]
    for a,b in((10,10),(86,12),(12,60),(85,61)): c.p([(a,b-5),(a+2,b),(a,b+5),(a-2,b)],l)
    return pronto(c,"#17407a","#205296")
@scene
def _4a(): # Wolverine: punho amarelo com três garras
    c=Icone()
    for x,t in((31,5),(44,2),(57,5)): c.p([(x,38),(x,t+9),(x+5,t),(x+7,t+10),(x+7,38)],"#e8eef8"); c.p([(x+4,38),(x+4,t+3),(x+5,t),(x+7,t+10),(x+7,38)],"#8fa0b8")
    punho(c,"#ffc81f","#fff0a0","#c88a00",48,46,.95,None); c.r(33,64,30,6,"#1f4fb8"); return pronto(c,"#1a3f98","#2550b4")
@scene
def _4b(): # Ciclope: óculos de rubi com dois raios vermelhos
    c=Icone()
    for f in(1,-1):
        X=lambda a:48+f*a; c.p([(X(10),30),(X(30),30),(X(40),72),(X(12),72)],"#ff2a3a"); c.p([(X(14),30),(X(26),30),(X(33),72),(X(17),72)],"#ff9a90"); c.p([(X(18),30),(X(22),30),(X(27),72),(X(22),72)],"#ffffff")
    for f in(1,-1):
        X=lambda a:48+f*a; c.p([(X(3),12),(X(38),9),(X(40),16),(X(35),38),(X(10),38),(X(3),26)],"#ffc928"); c.p([(X(8),17),(X(34),14),(X(31),33),(X(13),33),(X(8),25)],"#c8101f"); c.p([(X(8),17),(X(34),14),(X(33),20),(X(8),23)],"#ff6a70")
    c.r(43,12,11,7,"#ffc928"); c.r(12,10,30,2,"#fff0a0"); c.p([(14,16),(20,16),(17,31),(15,28)],"#ffc0c0"); return pronto(c,"#16327a","#204294")
@scene
def _4c(): # Tempestade: nuvem branca e raios
    c=Icone(); bolt(c,48,51,1,"#ffd23f"); bolt(c,28,49,.7); bolt(c,69,49,.7)
    for x,y,r in((26,27,13),(42,18,14),(58,20,14),(72,28,12)): c.e(x,y,r,r*.9,"#ffffff")
    c.r(20,26,56,13,"#ffffff"); [c.e(x,36,r,4,"#a8b8d4") for x,r in((26,10),(44,11),(60,10),(73,8))]; c.e(38,14,6,4,"#e4ecfa") ; return pronto(c,"#39435f","#485472")
@scene
def _4d(): # Jean Grey: pássaro de fogo
    c=Icone()
    def asa(f,k,q):
        X=lambda a:48+f*a*k; Y=lambda b:32+(b-32)*k; c.p([(X(a),Y(b)) for a,b in((0,30),(12,18),(24,8),(40,3),(36,14),(40,18),(33,25),(35,31),(25,33),(24,40),(13,40),(3,46))],q)
    for k,q in((1,"#f0401c"),(.78,"#ff9a1f"),(.5,"#ffe14a")): asa(1,k,q); asa(-1,k,q)
    c.p([(40,38),(56,38),(53,50),(62,62),(51,58),(48,69),(45,58),(34,62),(43,50)],"#ff9a1f"); c.p([(44,30),(52,30),(50,50),(48,62),(46,50)],"#ffe14a"); c.e(48,22,6,7,"#ffe14a"); c.p([(53,19),(61,23),(53,26)],"#f0401c"); c.r(50,20,2,2,"#3a1018"); c.p([(44,17),(41,7),(47,13),(50,6),(51,16)],"#ff9a1f"); return pronto(c,"#0f5a3a","#18704a")
@scene
def _5a(): # Professor X: cérebro e ondas mentais
    c=Icone()
    for r in(31,38): c.d.arc([48-r,34-r*.8,48+r,34+r*.8],-38,38,fill="#ffd23f",width=3); c.d.arc([48-r,34-r*.8,48+r,34+r*.8],142,218,fill="#ffd23f",width=3)
    q,d,l="#ff9ab0","#c84a70","#ffd8e0"
    for x,y,r in((36,24,10),(47,18,10),(59,22,10),(65,33,9),(31,36,9),(41,42,10),(57,42,10)): c.e(x,y,r,r*.95,q)
    c.p([(50,46),(60,46),(57,64),(52,64)],d); c.r(34,24,28,18,q); c.l([(49,9),(47,18),(51,26),(47,34),(49,50)],d,2)
    for p in([(30,27),(37,26),(39,32)],[(28,38),(36,38),(38,44)],[(40,16),(42,23)],[(58,14),(57,22),(64,24)],[(56,32),(64,34),(71,32)],[(55,41),(61,42),(63,48)]): c.l(p,d,2)
    c.e(36,19,4,2,l); c.e(57,17,3,2,l); return pronto(c,"#1f3f8a","#2a4fa4")
@scene
def _5b(): # Vampira: luva verde que absorve energia
    c=Icone()
    for f in(1,-1):
        X=lambda a:48+f*a; [c.p([(X(a),b),(X(a+7),b-9),(X(a+8),b-2),(X(a+15),b-8),(X(a+9),b+6),(X(a+7),b)],"#c070ff") for a,b in((23,18),(24,38),(20,56))]
    q,l,d="#4fc83a","#b0f27a","#237a24"
    for x,t in((30,13),(40,6),(50,5),(60,11)): c.d.rounded_rectangle([x,t,x+8,40],3,fill=q); c.r(x+1,t+3,2,18,l)
    c.p([(67,38),(74,29),(80,32),(74,47),(66,54)],q); c.p([(30,32),(68,32),(69,48),(62,57),(36,57),(29,48)],q); c.p([(62,34),(69,36),(69,48),(62,57),(56,57)],d); [c.l([(x,30),(x,36)],d) for x in(39,49,59)]; c.e(47,43,7,6,d); c.e(47,43,4,4,"#e8c8ff")
    c.p([(33,55),(64,55),(70,68),(27,68)],"#ffd23f"); c.p([(58,55),(64,55),(70,68),(60,68)],"#c88a00"); c.r(33,57,22,2,"#fff3a8"); return pronto(c,"#0f4a2a","#176238")
@scene
def _5c(): # Fera: frasco azul, óculos e tufos de pelo
    c=Icone(); b,d,l="#2f7af0","#1748a8","#8fc4ff"
    c.p([(40,8),(56,8),(56,26),(76,58),(72,67),(24,67),(20,58),(40,26)],"#e8f6ff"); c.p([(35,38),(61,38),(73,58),(70,64),(26,64),(23,58)],b); c.p([(58,38),(61,38),(73,58),(70,64),(60,64)],d); c.r(37,5,22,5,"#a8c4dc"); c.r(42,12,3,16,"#ffffff")
    c.p([(33,41),(37,34),(41,40),(46,33),(50,40),(55,34),(58,40),(63,42),(60,45),(35,45)],l); [c.e(x,y,r,r,"#dff0ff") for x,y,r in((50,28,2),(46,21,1.5),(66,60,2))]
    for x in(38,58): ring(c,x,52,9,7,"#ffd23f",3)
    c.r(46,50,5,2,"#ffd23f"); return pronto(c,"#123a86","#1a4a9e")
@scene
def _5d(): # Noturno: cauda azul em ponta saindo da fumaça
    c=Icone()
    for x,y,r in((28,55,11),(44,58,11),(61,57,11),(72,53,8),(20,47,7)): c.e(x,y,r,r*.85,"#7a3fd0")
    for x,y,r in((28,51,7),(45,53,7),(62,52,7)): c.e(x,y,r,r*.75,"#b088ff")
    P=[(40,52),(36,40),(42,30),(56,30),(68,26),(70,16)]; c.limb(P,"#2a5ae0",7); c.l([(x-1,y-2) for x,y in P[1:]],"#8ab0ff",2); c.p([(70,1),(82,17),(74,16),(70,22),(66,16),(58,17)],"#2a5ae0"); c.p([(70,1),(70,14),(66,16),(58,17)],"#8ab0ff")
    for x,y,r in((36,55,8),(52,57,7)): c.e(x,y,r,r*.7,"#9a62f0")
    return pronto(c,"#8a1426","#a41e32")
@scene
def _6a(): # Senhor Fantástico: braço azul esticado
    c=Icone(); P=[(10,62),(30,62),(40,54),(34,42),(20,34),(24,20),(42,16),(56,24),(62,34)]; c.limb(P,"#1a56c8",11); c.l([(x-1,y-3) for x,y in P],"#8ac0ff",2)
    k,h="#23242e","#5c6078"; c.limb([(61,33),(66,40)],k,13); c.p([(58,40),(70,32),(80,44),(70,56),(60,52)],k); [c.limb(p,k,6) for p in([(74,40),(88,38)],[(76,45),(90,46)],[(74,50),(87,54)],[(68,52),(78,61)],[(63,48),(60,60)])]; c.l([(62,35),(70,37),(76,42)],h,2); c.l([(57,30),(66,28)],"#ffffff",3); return pronto(c,"#3f9ae0","#58adf0")
@scene
def _6b(): # Mulher Invisível: pessoa transparente dentro do campo de força
    c=Icone(); c.e(48,36,31,31,"#ffffff"); c.e(48,36,28,28,"#2f86dc"); c.e(48,39,26,25,"#4aa4ee"); q="#a8e4ff"; c.e(48,26,9,10,q); c.p([(30,57),(32,46),(40,40),(56,40),(64,46),(66,57),(58,61),(48,63),(38,61)],q)
    w="#ffffff"; [c.r(round(48+10*math.sin(k*math.pi/5))-1,round(26-11*math.cos(k*math.pi/5))-1,3,3,w) for k in range(10)]; [c.r(x-1,y-1,3,3,w) for x,y in((30,55),(31,48),(36,42),(60,42),(65,48),(66,55))]
    c.d.arc([23,11,73,61],185,235,fill=w,width=4); return pronto(c,"#1c4a9a","#265ab2")
@scene
def _6c(): # Tocha Humana: chama
    c=Icone(); chama(c,48,67,58,62,("#f0401c","#ff9a1f","#ffe96a")); c.e(48,60,6,6,"#ffffff"); [c.p([(x,y-4),(x+3,y+1),(x,y+4),(x-3,y+1)],"#ffb51f") for x,y in((18,18),(78,14))]; return pronto(c,"#7a1414","#96201a")
@scene
def _6d(): # Coisa: punho de pedra laranja
    c=Icone(); q,l,d="#f08a2e","#ffc07a","#a84e12"
    def pedra(*p): c.p(p,d); x=sum(a for a,_ in p)/len(p); y=sum(b for _,b in p)/len(p); f=lambda k,i=0,j=0:[(x+i+(a-x)*k,y+j+(b-y)*k) for a,b in p]; c.p(f(.84,-.6,-.6),q); c.p(f(.42,-2,-2),l)
    c.p([(24,14),(72,14),(76,40),(66,66),(32,66),(22,42)],d)
    for k in range(4): x=22+k*13.5; pedra((x,12+abs(k-1.5)),(x+4,6+abs(k-1.5)),(x+10,6+abs(k-1.5)),(x+13,12),(x+13,24),(x+9,29),(x+2,28))
    pedra((22,29),(36,28),(40,35),(34,43),(22,42)); pedra((36,28),(54,29),(57,36),(50,43),(36,43)); pedra((54,29),(74,28),(76,40),(66,45),(52,42)); pedra((28,43),(46,43),(48,54),(36,58),(29,54)); pedra((47,43),(68,45),(65,56),(52,57)); pedra((32,56),(48,56),(48,67),(33,67)); pedra((48,57),(64,56),(63,67),(48,67)); return pronto(c,"#1c4a9a","#265ab2")
@scene
def _7a(): # Senhor das Estrelas: fita cassete com fones
    c=Icone(); c.d.arc([14,3,82,75],180,360,fill="#3a3c4c",width=6); c.d.arc([16,5,80,73],195,300,fill="#9a9eb4",width=1)
    for x in(10,76): c.d.rounded_rectangle([x,35,x+10,58],3,fill="#ff8a1f"); c.r(x+2,37,3,18,"#ffd09a")
    c.d.rounded_rectangle([24,26,72,62],3,fill="#f4ead2"); c.r(24,59,49,4,"#b8a880"); c.r(28,30,41,16,"#e0303a"); c.r(28,37,41,3,"#ffc928"); c.r(28,40,41,3,"#2fa8a0"); c.r(31,31,28,4,"#ffffff"); c.r(34,42,29,10,"#2a2030"); c.r(44,44,9,5,"#8a5a3a")
    for x in(39,58): c.e(x,47,4,4,"#ffffff"); c.e(x,47,1,1,"#2a2030")
    c.p([(33,63),(36,55),(60,55),(63,63)],"#cfc09a"); [c.r(x,58,2,2,"#2a2030") for x in(41,47,54)]; return pronto(c,"#7a1a3a","#92244a")
@scene
def _7b(): # Gamora: espada prateada no verde
    c=Icone(); c.p([(80,4),(82,12),(42,50),(36,44)],"#e8eef8"); c.p([(80,4),(82,12),(42,50),(39,47)],"#8fa0b8"); c.l([(75,9),(42,42)],"#ffffff"); c.p([(28,38),(34,34),(52,52),(48,58),(42,54),(32,44)],"#ffc928"); c.p([(28,38),(34,34),(43,43),(38,48)],"#fff0a0"); c.limb([(36,50),(22,64)],"#b0206a",7); [c.l([(33-k*5,49+k*5),(37-k*5,53+k*5)],"#ff7ab0",1) for k in range(3)]; c.e(20,65,4,4,"#ffc928"); c.e(41,46,3,3,"#ff4a9a"); return pronto(c,"#1f8a3a","#2ca34a")
@scene
def _7c(): # Rocket: cauda listrada e arma espacial
    c=Icone(); T=[(34,52),(24,40),(26,24),(40,12)]
    for k in range(37):
        t=k/36*3; i=min(int(t),2); f=t-i; x=T[i][0]+(T[i+1][0]-T[i][0])*f; y=T[i][1]+(T[i+1][1]-T[i][1])*f; r=10-abs(k-16)*.2; c.e(x,y,r,r*.9,"#3a2a28" if k//5%2 else "#b88a5a")
    c.l([(18,40),(19,26),(30,12)],"#e8c89a",1)
    c.p([(36,38),(78,26),(81,36),(40,50)],"#9aa8c0"); c.p([(36,38),(78,26),(79,29),(37,42)],"#e8eef8"); c.p([(76,23),(86,20),(90,36),(81,39)],"#3a4258"); c.p([(85,22),(89,21),(92,33),(88,35)],"#5affd0"); c.p([(44,48),(53,45),(58,62),(49,65)],"#3a4258"); c.p([(50,33),(62,30),(61,25),(49,28)],"#3a4258"); [c.e(x,y,2,2,"#5affd0") for x,y in((50,41),(58,38),(66,36))]; return pronto(c,"#c8581a","#dd6c28")
@scene
def _7d(): # Groot: broto de madeira no vaso
    c=Icone(); b,l,d,g,gl="#a86a38","#dba46a","#6b3c1a","#4fb83a","#a8ec6a"
    c.limb([(48,48),(47,34),(49,20)],b,9); c.limb([(47,36),(34,30),(28,20)],b,5); c.limb([(49,32),(62,27),(68,17)],b,5); c.l([(46,46),(45,34),(47,20)],l,2); c.l([(50,46),(51,36)],d,2)
    for x,y,r in((27,16,7),(69,13,7),(44,10,6),(54,9,6)): c.e(x,y,r,r*.75,g); c.e(x-1,y-2,r*.5,r*.3,gl)
    c.p([(28,46),(68,46),(63,67),(33,67)],"#d8602e"); c.p([(57,46),(68,46),(63,67),(55,67)],"#9c3c16"); c.r(25,43,46,7,"#f08450"); c.r(25,48,46,2,"#9c3c16"); c.r(28,44,20,1,"#ffc09a"); return pronto(c,"#4a2f1c","#5e3d26")
@scene
def _8a(): # Homem-Aranha: teia
    c=Icone(); c.e(48,36,33,31,"#1f46b0"); w="#ffffff"; A=[(48+32*math.cos(k*math.pi/4+.2),36+30*math.sin(k*math.pi/4+.2)) for k in range(8)]
    for p in A: c.l([(48,36),p],w,2)
    for k in(.27,.52,.77,.99):
        Q=[(48+(x-48)*k,36+(y-36)*k) for x,y in A]
        for i in range(8): (x0,y0),(x1,y1)=Q[i],Q[(i+1)%8]; mx,my=(x0+x1)/2,(y0+y1)/2; c.l([(x0,y0),(mx+(48-mx)*.12,my+(36-my)*.12),(x1,y1)],w,2 if k>.5 else 1)
    return pronto(c,"#c8141f","#e0242e")
@scene
def _8b(): # Demolidor: bastões vermelhos sobre ondas de radar
    c=Icone(); c.e(48,36,32,31,"#3a060c")
    for r,q in((31,"#ffb0a8"),(22,"#d84a50"),(13,"#a82830")): ring(c,48,36,r,r*.97,q,3)
    for f in(1,-1):
        X=lambda a:48+f*a; c.limb([(X(-26),12),(X(26),60)],"#16060a",12)
    for f in(1,-1):
        X=lambda a:48+f*a; c.limb([(X(-26),12),(X(22),56)],"#f0303a",8); c.l([(X(-27),10),(X(18),51)],"#ff9a90",2); c.limb([(X(17),52),(X(26),60)],"#f4f6f8",8); c.limb([(X(-26),12),(X(-22),16)],"#f4f6f8",8)
    return pronto(c,"#a8121c","#c01e28")
@scene
def _8c(): # Justiceiro: mira e bala
    c=Icone(); w="#f4f6f8"; ring(c,48,36,28,28,w,5); [c.r(*q,w) for q in((46,2,5,15),(46,56,5,14),(13,34,15,5),(69,34,15,5))]
    c.p([(42,52),(42,32),(44,25),(48,19),(52,25),(54,32),(54,52)],"#ffc928"); c.p([(42,32),(44,25),(48,19),(52,25),(54,32)],"#d8703a"); c.r(44,33,3,18,"#fff0a0"); c.r(51,33,4,20,"#b87a00"); c.r(41,50,15,4,"#b87a00"); return pronto(c,"#23262f","#31353f")
@scene
def _8d(): # Deadpool: duas espadas e um taco
    c=Icone()
    for f in(1,-1):
        X=lambda a:48+f*a; c.p([(X(-31),62),(X(-26),65),(X(21),20),(X(17),16)],"#e8eef8"); c.l([(X(-27),64),(X(20),19)],"#8fa0b8",2); c.limb([(X(21),16),(X(31),7)],"#2a2b36",7); [c.e(X(a),b,1,1,"#ffffff") for a,b in((23,14),(27,10),(31,6))]; c.limb([(X(13),14),(X(24),24)],"#ffc928",3)
    c.p([(25,62),(28,46),(38,36),(50,34),(62,39),(70,50),(72,62)],"#c87a1f"); [c.e(x,y,5,4,q) for x,y,q in((31,43,"#4fae45"),(39,36,"#e0303a"),(48,33,"#6fd04c"),(57,35,"#ffe14a"),(65,42,"#4fae45"))]
    c.p([(23,66),(26,53),(34,45),(46,41),(58,44),(67,54),(71,66)],"#f8be44"); c.p([(27,63),(30,54),(37,48),(45,45),(38,53),(33,63)],"#ffe49a"); [c.r(x,y,2,2,"#c87a1f") for x,y in((46,52),(54,57),(60,52),(44,61))]; return pronto(c,"#a8121c","#c01e28")

if __name__=="__main__":
    out=sys.argv[1]; only=sys.argv[2:] or S
    for n in only: S[n]().i.quantize(64).resize((W*6,H*6),0).save(f"{out}/{n}.png",optimize=True)
    sh=Image.new("RGB",(4*300,((len(only)+3)//4)*225),"#fff")
    for k,n in enumerate(only): sh.paste(S[n]().i.resize((288,216),0),(k%4*300+6,k//4*225+4))
    sh.save("/tmp/marvel.png")
