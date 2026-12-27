"""Cuts a plant out of its black background: python3 tools/cut.py picture.png images/plants/name.webp It also makes the small copy for the list. (needs numpy, opencv, pillow, scipy)"""
import os,sys,numpy as np,cv2
from PIL import Image
from scipy import ndimage as nd
src,out=sys.argv[1:3]
a=np.asarray(Image.open(src).convert('RGB')).astype(np.float32);H,W,_=a.shape;k=W/1254;v=a.max(2);print(W,H,'corners',[a[y,x].round().tolist() for y,x in((5,5),(5,W-6),(H-6,5),(H-6,W-6))])
# the light left in the black background, from the pixels far from the plant
hard=cv2.dilate((v>46).astype('uint8'),np.ones((int(41*k),)*2,'uint8'));w=(1-hard).astype(np.float32);s=60*k
bg=np.dstack([cv2.GaussianBlur(a[...,c]*w,(0,0),s)/np.maximum(cv2.GaussianBlur(w,(0,0),s),1e-3) for c in range(3)]);bg=np.where((cv2.GaussianBlur(w,(0,0),s)>.004)[...,None],bg,0)
d=(a-bg).max(2);soft=np.clip((d-7)/30,0,1);soft=soft*soft*(3-2*soft)
# inside of leaves, fruit and stem stays solid, even where it is dark
m=(d>15).astype('uint8');m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,3),'uint8'));l,n=nd.label(1-m);sz=nd.sum(1-m,l,range(1,n+1));lim=260*k*k
small=np.isin(l,1+np.flatnonzero(sz<lim));y=np.mgrid[0:H,0:W][0]
solid=(m|small).astype('uint8');solid=cv2.erode(cv2.morphologyEx(solid,cv2.MORPH_OPEN,np.ones((5,5),'uint8')),np.ones((3,3),'uint8'))
A=np.maximum(soft,cv2.GaussianBlur(solid.astype(np.float32),(0,0),.8))
# only the plant: drop loose specks
l,n=nd.label(A>.12,np.ones((3,3)));sz=nd.sum(np.ones_like(A),l,range(n+1));sz[0]=0
keep=np.flatnonzero(sz>40*k*k);rim=set(np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]));keep=[i for i in keep if i==sz.argmax() or i not in rim];A*=np.isin(l,keep)
# a plant that touches the edge of the picture is cut flat there: fade it softly
f=max(1,int(46*k));y,x=np.mgrid[0:H,0:W]
for side,far in((A[0],y),(A[-1],H-1-y),(A[:,0],x),(A[:,-1],W-1-x)):
    if (side>.3).sum()>12*k:t=np.clip(far/f,0,1);A=A*(t*t*(3-2*t));print('touches an edge')
rgb=(a-(1-A[...,None])*bg)/np.maximum(A,.15)[...,None];rgb=np.where(A[...,None]>.98,a,rgb)
ys,xs=np.where(A>.1);b=(max(0,xs.min()-4),max(0,ys.min()-4),min(W,xs.max()+5),min(H,ys.max()+5))
o=Image.fromarray(np.dstack([rgb.clip(0,255),A*255]).round().astype('uint8'),'RGBA').crop(b);print('plant',o.size)
o.thumbnail((1200,1560),Image.LANCZOS);o.save(out,quality=88,method=6)
# the small copy for the list
d,n=os.path.split(out);os.makedirs(d+'/small',exist_ok=True);o.thumbnail((300,300),Image.LANCZOS);o.save(d+'/small/'+n,quality=86,method=6)
