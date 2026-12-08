#!/usr/bin/env python3
"""Extrait, pour un pays, les séries du graphique budgétaire (format BUDGET de budget.js)
à partir des fichiers Eurostat JSON-stat de tools/budget/raw/ (téléchargés par François le 08/12/2026).
Usage : python3 tools/budget/eurostat_extract.py DE [2005 2024]
Catégories (comme budget.js) : soc=GF10, hea=GF07, edu=GF09, eco=GF04, int=GF0107, def=GF02, sec=GF03,
oth = GF01 - GF0107 + GF05 + GF06 + GF08 ; tot=TOTAL ; debt=GD ; def_=B9 (déficit) ; gdp=croissance en volume."""
import json, sys, os
R=os.path.join(os.path.dirname(__file__),'raw')
def load(f):
    d=json.load(open(os.path.join(R,f)))
    ids,sz=d['id'],d['size']; idx={k:d['dimension'][k]['category']['index'] for k in ids}
    def get(**kw):
        pos=0
        for k,s in zip(ids,sz):
            i=idx[k][kw[k]] if k in kw else 0
            pos=pos*s+i
        return d['value'].get(str(pos))
    return get, idx
def series(geo,y0,y1):
    out={}
    cof,ci=load('gov_10a_exp.json'); dd,di=load('gov_10dd_edpt1.json'); gd,gi=load('nama_10_gdp.json')
    yrs=[str(y) for y in range(y0,y1+1)]
    def c(code): return [cof(cofog99=code,geo=geo,time=y) if geo in ci['geo'] and y in ci['time'] else None for y in yrs]
    m={'soc':'GF10','hea':'GF07','edu':'GF09','eco':'GF04','int':'GF0107','def':'GF02','sec':'GF03'}
    cat={k:c(v) for k,v in m.items()}
    g1,g107,g5,g6,g8=c('GF01'),c('GF0107'),c('GF05'),c('GF06'),c('GF08')
    cat['oth']=[None if None in (a,b,e,f,h) else round(a-b+e+f+h,1) for a,b,e,f,h in zip(g1,g107,g5,g6,g8)]
    out['cat']=cat; out['tot']=c('TOTAL')
    out['debt']=[dd(na_item='GD',geo=geo,time=y) if geo in di['geo'] and y in di['time'] else None for y in yrs]
    out['deficit']=[dd(na_item='B9',geo=geo,time=y) if geo in di['geo'] and y in di['time'] else None for y in yrs]
    out['gdp']=[gd(geo=geo,time=y) if geo in gi['geo'] and y in gi['time'] else None for y in yrs]
    return out
if __name__=='__main__':
    geo=sys.argv[1]; y0=int(sys.argv[2]) if len(sys.argv)>2 else 2005; y1=int(sys.argv[3]) if len(sys.argv)>3 else 2024
    print(json.dumps({'y0':y0,'y1':y1,**series(geo,y0,y1)},ensure_ascii=False))
