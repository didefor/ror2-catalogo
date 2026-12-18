import json,re,sys
EN=json.load(open('/mnt/user-data/uploads/Documents/ror2-catalogo/_dev/catalog_en.json'))
T='/home/claude/tr/'
def tsv(fn): return [l.rstrip('\n').split('\t') for l in open(T+fn,encoding='utf8') if l.strip()]
TAGMAP={'Utility':'u','IsUtility':'u','Damage':'d','Death':'death','Void':'v','HallowedGreen':'hallowed','HumanObjective':'human','Temporary':'temp','Healing':'h','Health':'h'}
def norm(s):
    if not s: return s
    s=s.replace(' ⏎ ','\n').replace('⏎','\n')
    s=re.sub(r'\[(\w+)\]',lambda m:'['+TAGMAP.get(m.group(1),m.group(1))+']',s)
    s=re.sub(r'\[k\]([^\[|]*)\|([^\[]*)\[/\]',r'[k]\2[/]',s)
    return s
miss=[]
it={r[0]:r for r in tsv('pt_items_1.tsv')+tsv('pt_items_2.tsv')+tsv('pt_items_3.tsv')}
for x in EN['items']:
    r=it.get(x['id'])
    if not r: miss.append(('item',x['id'])); continue
    x['pt']=dict(name=r[1],quote=norm(r[2]),desc=norm(r[3]))
    x['desc']=norm(x['desc']); x['quote']=norm(x['quote'])
eq={r[0]:r for r in tsv('pt_eq.tsv')}
UNREL={'EliteSecretSpeedEquipment','IrradiatingLaser','LunarPortalOnUse','EliteGoldEquipment','GhostGun','SoulJar'}
EN['equipment']=[x for x in EN['equipment'] if x['id'] not in UNREL]
for x in EN['equipment']:
    r=eq.get(x['id'])
    if not r: miss.append(('eq',x['id'])); continue
    x['pt']=dict(name=r[1],quote=norm(r[2]),desc=norm(r[3])); x['desc']=norm(x['desc']); x['quote']=norm(x['quote'])
ar={r[0]:r for r in tsv('pt_art.tsv')}
for x in EN['artifacts']:
    r=ar.get(x['id']); x['pt']=dict(name=r[1],desc=norm(r[2])); x['desc']=norm(x['desc'])
sv={}; sk={}
for r in tsv('pt_surv_1.tsv')+tsv('pt_surv_2.tsv'):
    if r[0].startswith('#'): sv[r[0][1:]]=r
    else: sk[r[0]]=r
for s in EN['survivors']:
    r=sv.get(s['name'])
    if not r: miss.append(('surv',s['name'])); continue
    s['pt']=dict(name=r[1],desc=r[2],escape=r[3],vanish=r[4],umbra=r[5])
    for k in s['skills']:
        r=sk.get(k['key'])
        if not r: miss.append(('skill',k['key'])); continue
        k['pt']=dict(name=r[1],desc=norm(r[2])); k['desc']=norm(k['desc'])
print('missing',miss)
json.dump(EN,open('/home/claude/build/merged.json','w'),ensure_ascii=False,indent=1)
alltext=json.dumps(EN,ensure_ascii=False)
print(sorted(set(re.findall(r'\[([a-zA-Z#0-9]+)\]',alltext))))
