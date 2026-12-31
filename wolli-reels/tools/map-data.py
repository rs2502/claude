import json,math,sys
d=json.load(open(sys.argv[1]))['elements']; lat0,lon0=52.8180439,8.9904759
N={e['id']:(e['lon'],e['lat']) for e in d if e['type']=='node'}
W={e['id']:e for e in d if e['type']=='way'}
kx=111320*math.cos(math.radians(lat0)); ky=110540
def pts(w):
    out=[]
    for n in w['nodes']:
        if n in N:
            x,y=N[n]; out+= [round((x-lon0)*kx,1),round((y-lat0)*ky,1)]
    return out
B,R,WA,G,L=[],[],[],[],[]
def h(t):
    try: return float(t['height'].split()[0])
    except Exception: pass
    try: return float(t['building:levels'])*3+2.5
    except Exception: pass
    return {'garage':3,'garages':3,'shed':3,'church':16,'roof':3.5}.get(t.get('building'),6.5)
target=None
for w in W.values():
    t=w.get('tags',{}); p=pts(w)
    if len(p)<4: continue
    if 'building' in t:
        if w['id']==675816276: target=len(B)
        B.append([round(h(t),1)]+p[:-2])
    elif t.get('highway') in('primary','secondary','tertiary'): R.append([2]+p)
    elif t.get('highway') in('unclassified','residential','living_street'): R.append([1]+p)
    elif t.get('highway') in('service','track','pedestrian'): R.append([0]+p)
    elif t.get('waterway') in('stream','river','ditch'): L.append([2 if t['waterway']!='ditch' else 1]+p)
    elif t.get('natural')=='water': WA.append(p)
    elif t.get('natural')=='wood' or t.get('landuse')in('forest','village_green','recreation_ground') or t.get('leisure')in('park','pitch'): G.append(p)
for e in d:
    if e['type']=='relation' and 'building' in e.get('tags',{}):
        for m in e['members']:
            if m['role']=='outer' and m['ref'] in W: B.append([round(h(e['tags']),1)]+pts(W[m['ref']])[:-2])
print(len(B),len(R),len(WA),len(G),len(L),'target',target,B[target] if target is not None else None)
json.dump(dict(attribution='© OpenStreetMap',target=target,buildings=B,roads=R,water=WA,streams=L,green=G),open(sys.argv[2],'w'),separators=(',',':'))
