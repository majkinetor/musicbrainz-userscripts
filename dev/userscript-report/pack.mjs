// The page's data repeats itself (a script's features sit in its finding, its basis and its analysis), so the page carries each
// repeated value once: [root, shared], where {"$": n} stands for shared[n]. Plain text, so git still stores a rebuild as a small change.
export function unpack([root,shared]){
  const open=v=>!v||typeof v!=='object'?v:'$' in v?open(shared[v.$]):Array.isArray(v)?v.map(open):Object.fromEntries(Object.entries(v).map(([k,x])=>[k,open(x)]));
  return open(root);
}
export function pack(data){
  const count=new Map(),index=new Map(),shared=[];
  const walk=v=>{const key=JSON.stringify(v);if(key.length>12){count.set(key,(count.get(key)||0)+1);if(count.get(key)>1)return;}if(v&&typeof v==='object')Object.values(v).forEach(walk);};
  const inner=v=>Array.isArray(v)?v.map(ref):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,ref(x)])):v;
  const ref=v=>{
    const key=JSON.stringify(v);if(!(count.get(key)>1))return inner(v);
    if(!index.has(key)){index.set(key,shared.push(null)-1);shared[index.get(key)]=inner(v);}
    return {$:index.get(key)};
  };
  data=JSON.parse(JSON.stringify(data));walk(data);
  const packed=[inner(data),shared];
  if(JSON.stringify(unpack(packed))!==JSON.stringify(data))throw new Error('The packed report data does not unpack to the same data');
  return packed;
}
// The data of a built page, for the tests.
export const reportData=html=>unpack(JSON.parse(html.match(/<script type="application\/json" id="report-data">([\s\S]*?)<\/script>/)[1]));
