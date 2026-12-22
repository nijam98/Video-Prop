# python3 src/cut_product.py <screenshot-produk.png> <folder-output>
import cv2,numpy as np,sys
im=cv2.imread(sys.argv[1])
s=1206/920;x0,y0=int(200*s),int(480*s);S=3
c=im[y0:y0+793,x0:x0+708]
c=cv2.resize(c,None,fx=S,fy=S,interpolation=cv2.INTER_LANCZOS4)
b=cv2.GaussianBlur(c,(0,0),2.2);c=cv2.addWeighted(c,1.45,b,-.45,0)
def rr(m,pts,radii):
    # polygon with rounded corners
    out=[];n=len(pts);P=np.array(pts,float)
    for i in range(n):
        p,a,d=P[i],P[i-1],P[(i+1)%n];r=radii[i]
        u=p+(a-p)/np.linalg.norm(a-p)*r;v=p+(d-p)/np.linalg.norm(d-p)*r
        for t in np.linspace(0,1,14): out.append((1-t)**2*u+2*t*(1-t)*p+t*t*v)
    cv2.fillPoly(m,[(np.array(out)*S*16).astype(np.int32)],255,cv2.LINE_AA,4)
M=lambda:np.zeros(c.shape[:2],np.uint8)
bot=M()
rr(bot,[(42,293),(348,293),(367,314),(367,770.5),(42,770.5)],[26,10,14,28,28])
rr(bot,[(119,272),(294,272),(294,289),(119,289)],[2,2,4,4])                       # gold collar
rr(bot,[(105.5,95),(306,95),(306,274),(105.5,274)],[10,10,8,8])                   # cap
cv2.ellipse(bot,(int(205.5*S),int(93*S)),(int(90*S),int(10*S)),0,0,360,255,-1,cv2.LINE_AA)
box=M(); rr(box,[(314,11),(670.5,12),(671,751),(314,751)],[3,3,3,3])
both=cv2.max(bot,box)
f=lambda m:cv2.GaussianBlur(m,(0,0),1.1)
def save(n,m,r):
    x1,y1,x2,y2=[v*S for v in r];o=np.dstack([c,f(m)])[y1:y2,x1:x2];cv2.imwrite(n,o);print(n,o.shape)
A=sys.argv[2].rstrip('/')+'/'
save(A+'bottle.png',bot,(34,78,376,778)); save(A+'set.png',both,(34,4,678,778))
