# Estilo comum dos ícones de Heróis DC, Marvel e Consoles: um símbolo grande no centro, com contorno escuro,
# sobre raios em dois tons da cor do herói ou do jogo. Mesmo quadro de 96x72 dos outros desenhos.
# Sem logos, rostos, uniformes ou arte oficial.
import math
from PIL import Image, ImageDraw, ImageFilter
from art import C, W, H, star
INK="#0b0d1a"
class Icone(C):
    """Desenhe só o símbolo (use c.p, c.e, c.r, c.l, c.limb); o que não for pintado fica transparente. Área útil: x de 12 a 84, y de 6 a 66."""
    def __init__(s): s.i=Image.new("RGBA",(W,H),(0,0,0,0)); s.d=ImageDraw.Draw(s.i)
    def rgb(s,c): return super().rgb(c)+(255,)
    def cut(s,pts): s.d.polygon(pts,fill=(0,0,0,0))          # recorta um buraco
    def cute(s,x,y,rx,ry): s.d.ellipse([x-rx,y-ry,x+rx,y+ry],fill=(0,0,0,0))
    def grow(s,n): # símbolo um pouco maior, sem suavizar
        w,h=round(W*n),round(H*n); b=s.i.resize((w,h),0); s.i=Image.new("RGBA",(W,H),(0,0,0,0)); s.i.paste(b,((W-w)//2,(H-h)//2)); s.d=ImageDraw.Draw(s.i)
def fundo(a,b,n=12,x=48,y=36):
    """Raios: a é a cor principal; b, a mesma cor um pouco mais clara ou a segunda cor do herói."""
    c=C(a)
    for k in range(n): u,v=2*math.pi*k/n+.13,2*math.pi*(k+.5)/n+.13; c.p([(x,y),(x+90*math.cos(u),y+90*math.sin(u)),(x+90*math.cos(v),y+90*math.sin(v))],b)
    return c
def pronto(icone,a,b,tinta=INK,halo=None):
    """Junta fundo, contorno de 2 pixels e símbolo. halo: cor de um fio claro por fora, para símbolo escuro em fundo escuro."""
    f=fundo(a,b); m=icone.i.getchannel("A").point(lambda v:255 if v>127 else 0)
    if halo: f.i.paste(Image.new("RGB",(W,H),halo),(0,0),m.filter(ImageFilter.MaxFilter(7)))
    f.i.paste(Image.new("RGB",(W,H),tinta),(0,0),m.filter(ImageFilter.MaxFilter(5))); f.i.paste(icone.i.convert("RGB"),(0,0),m); return f
def bolt(c,x,y,k,q="#ffd23f",l="#fff3a8"): # raio simples, centrado em x,y
    P=lambda*a:[(x+i*k,y+j*k) for i,j in a]
    c.p(P((4,-20),(-12,3),(-2,3),(-7,20),(12,-5),(2,-5),(10,-20)),q); c.p(P((4,-20),(-12,3),(-8,3),(7,-20)),l)
