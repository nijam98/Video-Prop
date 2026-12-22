# brightness-preserving: keep the recorded signal level, only convert BT.2020 primaries -> BT.709, restore luma after gamut clip
import numpy as np
n=33; g=np.linspace(0,1,n)
b,gg,r=np.meshgrid(g,g,g,indexing='ij'); E=np.stack([r,gg,b],-1).reshape(-1,3)
m=np.array([[1.6605,-.5876,-.0728],[-.1246,1.1329,-.0083],[-.0182,-.1006,1.1187]])
o=np.clip((E**2.2)@m.T,0,1)**(1/2.2)
y0=E@[.2627,.678,.0593]; y1=o@[.2126,.7152,.0722]
o=np.clip(o+(y0-y1)[:,None],0,1)
open("sdr.cube","w").write(f"LUT_3D_SIZE {n}\n"+"\n".join("%.6f %.6f %.6f"%tuple(v) for v in o))
