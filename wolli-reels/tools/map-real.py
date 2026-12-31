# real map around the practice for MapOutro: python3 map-real.py osm-extract.json ../src/map-real.json
import json,math,sys
d=json.load(open(sys.argv[1]))['elements']; lat0,lon0=52.8180439,8.9904759  # Am Bürgerpark 6 (OSM way 675816276)
N={e['id']:e for e in d if e['type']=='node'}; W={e['id']:e for e in d if e['type']=='way'}
kx=111320*math.cos(math.radians(lat0)); ky=110540; LIM=2600
def xy(ids): return [(round((N[n]['lon']-lon0)*kx,1),round((N[n]['lat']-lat0)*ky,1)) for n in ids if n in N]
def flat(p): return [v for q in p for v in q]
def near(p): return p and min(math.hypot(*q) for q in p)<LIM
def area(t):
    if t.get('natural')=='water': return 'water'
    if t.get('natural')=='wood' or t.get('landuse')=='forest': return 'wood'
    if t.get('leisure') in('park','garden','pitch','swimming_pool') or t.get('landuse') in('recreation_ground','village_green','cemetery','grass'): return 'park'
def h(t):
    for k,f in(('height',lambda v:float(v.split()[0])),('building:levels',lambda v:float(v)*3+2.5)):
        try: return f(t[k])
        except Exception: pass
    return {'garage':3,'garages':3,'shed':3,'church':16,'roof':3.5,'industrial':10}.get(t.get('building'),6.5)
out=dict(buildings=[],roads=[],rail=[],streams=[],water=[],wood=[],park=[]); target=None; bad=0
def rings(ms):
    global bad
    segs=[W[m['ref']]['nodes'][:] for m in ms if m['type']=='way' and m['role'] in('outer','') and m['ref'] in W]
    if len(segs)<sum(m['type']=='way' and m['role'] in('outer','') for m in ms): bad+=1
    while segs:
        r=segs.pop()
        while r[0]!=r[-1]:
            for i,s in enumerate(segs):
                if s[0]==r[-1]: r+=segs.pop(i)[1:];break
                if s[-1]==r[-1]: r+=segs.pop(i)[::-1][1:];break
            else: break
        if r[0]==r[-1]: yield r
for w in W.values():
    t=w.get('tags',{}); p=xy(w['nodes'])
    if len(p)<2 or not near(p): continue
    hw=t.get('highway')
    if 'building' in t and len(p)>3:
        if w['id']==675816276: target=len(out['buildings'])
        out['buildings'].append([round(h(t),1)]+flat(p[:-1]))
    elif hw in('primary','secondary','tertiary'): out['roads'].append([2]+flat(p))
    elif hw in('unclassified','residential','living_street','pedestrian'): out['roads'].append([1]+flat(p))
    elif hw in('service','track','path','footway','cycleway'): out['roads'].append([0]+flat(p))
    elif t.get('railway') in('rail','light_rail','narrow_gauge','preserved') and 'service' not in t: out['rail'].append(flat(p))
    elif t.get('waterway') in('stream','river','ditch','drain'): out['streams'].append([2 if t['waterway'] in('stream','river') else 1]+flat(p))
    elif area(t) and w['nodes'][0]==w['nodes'][-1]: out[area(t)].append(flat(p))
for e in d:
    if e['type']!='relation': continue
    t=e.get('tags',{}); k='buildings' if 'building' in t else area(t)
    if not k: continue
    for r in rings(e['members']):
        p=xy(r)
        if len(p)>3 and near(p): out[k].append(([round(h(t),1)] if k=='buildings' else [])+flat(p[:-1] if k=='buildings' else p))
print({k:len(v) for k,v in out.items()},'target',target,'incomplete relations',bad)
json.dump(dict(attribution='© OpenStreetMap',target=target,**out),open(sys.argv[2],'w'),separators=(',',':'))
