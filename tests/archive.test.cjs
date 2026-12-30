const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const html=read('index.html'),js=read('index.js'),css=read('index.css');
function boot(opts={}){
 const targets=[{classList:{added:[],add(c){this.added.push(c)}}},{classList:{added:[],add(c){this.added.push(c)}}}];
 const callbacks={},glow={style:{}},media={reduced:{matches:!!opts.reduced},fine:{matches:true}};
 const observed=[],unobserved=[];let intersect;
 class Observer{constructor(cb){intersect=cb}observe(el){observed.push(el)}unobserve(el){unobserved.push(el)}}
 const document={getElementById(){return glow},addEventListener(k,v){callbacks[k]=v},querySelectorAll(){return targets}};
 const window=opts.noMedia?{}:{matchMedia(s){return s.includes('reduced')?media.reduced:media.fine}};
 vm.runInNewContext(js,{document,window,IntersectionObserver:opts.noObserver?undefined:Observer,console:{log(){}}});
 callbacks.DOMContentLoaded();return {targets,callbacks,glow,media,observed,unobserved,intersect};
}
test('public links replace every dummy anchor and feedback email',()=>{
 assert.doesNotMatch(html,/href="#"|your-email@example\.com/);
 for(const repo of ['TMS_Ledger','Neon_Backend','Hugging_Face','Redesigned_Nepal_Mobile_store','My_Work/issues'])assert.ok(html.includes('https://github.com/Jagdishsah/'+repo));
 assert.match(html,/View related repo/);
});
test('optional animation uses one-time observer and does not hide content',()=>{
 const r=boot();assert.equal(r.observed.length,2);r.intersect([{isIntersecting:true,target:r.targets[0]},{isIntersecting:false,target:r.targets[1]}]);
 assert.deepEqual(r.targets[0].classList.added,['reveal-once']);assert.deepEqual(r.targets[1].classList.added,[]);assert.equal(r.unobserved.length,1);
 assert.doesNotMatch(js,/style\.opacity\s*=/);
});
test('reduced motion and unsupported browser APIs leave content usable',()=>{
 for(const opts of [{reduced:true},{noObserver:true},{noMedia:true}]){const r=boot(opts);assert.equal(r.observed.length,0);assert.deepEqual(r.targets[0].classList.added,[]);}
 const r=boot({reduced:true});assert.equal(r.callbacks.mousemove,undefined);
});
test('pointer glow stops when motion preference changes',()=>{
 const r=boot();r.callbacks.mousemove({clientX:10,clientY:20});assert.equal(r.glow.style.left,'10px');r.media.reduced.matches=true;r.callbacks.mousemove({clientX:30,clientY:40});assert.equal(r.glow.style.left,'10px');
});
test('responsive grid, keyboard focus and reduced-motion rules present',()=>{
 assert.match(css,/minmax\(min\(100%, 300px\), 1fr\)/);assert.match(css,/a:focus-visible/);assert.match(css,/prefers-reduced-motion: reduce/);assert.match(css,/\.project-card, \.archive-row \{ animation: none/);
});
