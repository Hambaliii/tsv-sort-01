import f from 'node:fs'
let n=f.readdirSync('/input/')[0],r=f.readFileSync('/input/'+n,'utf8').slice(0,-1).split('\n'),k=x=>x.split('\t')[1].replace(/\d+/g,y=>y.padStart(99,0));f.writeFileSync('/output/'+n.slice(0,-2)+'out',r.sort((a,b)=>(k(a)>k(b))-(k(a)<k(b))).join('\n')+'\n')
