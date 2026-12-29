(()=>{
'use strict';
// Original, randomized practice tasks. All options and answers are generated locally.
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)],range=n=>Array.from({length:n},(_,i)=>i);
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const unique=a=>[...new Map(a.map(x=>[x.key,x])).values()];
const pic=(emoji,label)=>({kind:'pic',emoji,label,key:'pic:'+label});
const num=n=>({kind:'number',label:String(n),key:'n:'+n});
const dots=n=>({kind:'dots',count:n,label:n+' dots',key:'dots:'+n});
const colors=[['red','#e75969'],['blue','#4f82d8'],['green','#2fae85'],['yellow','#e8ac34']];
const shapes=['circle','square','triangle','diamond'];
const shape=(c,s)=>({kind:'shape',color:colors[c][1],shape:shapes[s],label:colors[c][0]+' '+shapes[s],key:'shape:'+c+':'+s,c,s});
const blank={kind:'blank',label:'blank',key:'blank'};
const gridTile=(rows,cols,marked)=>{const cells=range(rows*cols).map(i=>marked.includes(i)?1:0);return {kind:'grid',rows,cols,cells,label:'Filled cells '+cells.flatMap((v,i)=>v?['row '+(Math.floor(i/cols)+1)+' column '+(i%cols+1)]:[]).join(', '),key:'grid:'+rows+':'+cols+':'+cells.join('')}};
const block=(label,items,cols=null)=>({label,items,cols});
const model=(id,prompt,speech,blocks,answer,pool,count=4)=>({id,prompt,speech,blocks,options:shuffle([answer,...shuffle(unique(pool).filter(x=>x.key!==answer.key)).slice(0,count-1)]),answer:answer.key});
const numericPool=(answer)=>[...new Set([Math.max(0,answer-3),Math.max(0,answer-2),Math.max(0,answer-1),answer,answer+1,answer+2,answer+3,answer+4])].map(num);
const categories=[
 ['Fruit',[['🍎','apple'],['🍌','banana'],['🍇','grapes'],['🍓','strawberry'],['🍐','pear'],['🍊','orange']]],
 ['Animals',[['🐶','dog'],['🐱','cat'],['🐸','frog'],['🐢','turtle'],['🐘','elephant'],['🦊','fox']]],
 ['Vehicles',[['🚗','car'],['🚌','bus'],['🚲','bicycle'],['🚆','train'],['🚜','tractor'],['🚕','taxi']]],
 ['Clothes',[['👕','shirt'],['👖','pants'],['🧦','socks'],['🧤','gloves'],['🧢','cap'],['🧥','coat']]],
 ['Instruments',[['🎸','guitar'],['🎹','piano'],['🥁','drum'],['🎺','trumpet'],['🎻','violin'],['🪇','maracas']]],
 ['School supplies',[['✏️','pencil'],['📏','ruler'],['✂️','scissors'],['📒','notebook'],['🖍️','crayon'],['🎒','backpack']]],
 ['Weather',[['☀️','sunshine'],['🌧️','rain'],['❄️','snow'],['🌪️','tornado'],['⛈️','thunderstorm'],['🌫️','fog']]],
 ['Kitchen items',[['🥄','spoon'],['🍴','fork'],['🍽️','plate'],['🥣','bowl'],['🫖','teapot'],['🍳','frying pan']]]
].map(([name,arr])=>({name,items:arr.map(x=>pic(...x))}));
const allPics=unique(categories.flatMap(c=>c.items));
const relations=[
 [['🧢','cap','🧑','head'],['🧦','sock','🦶','foot'],['🧤','glove','✋','hand'],['👓','glasses','👁️','eye']],
 [['🐝','bee','🍯','honey'],['🐄','cow','🥛','milk'],['🐔','hen','🥚','egg'],['🐑','sheep','🧶','wool']],
 [['🪮','comb','💇','hair'],['✂️','scissors','📄','paper'],['🔑','key','🔒','lock'],['🪥','toothbrush','🦷','teeth']],
 [['🌱','seedling','🌳','tree'],['🐛','caterpillar','🦋','butterfly'],['🥚','egg','🐣','chick'],['🧊','ice','💧','water']],
 [['🚂','train','🛤️','railway'],['🚗','car','🛣️','road'],['⛵','sailboat','🌊','sea'],['✈️','airplane','☁️','sky']],
 [['👩‍🍳','cook','🍲','food'],['🎨','artist','🖼️','painting'],['🧑‍🌾','farmer','🌽','crops'],['👷','builder','🏠','house']],
 [['🔴','red circle','🔵','blue circle'],['🔶','orange diamond','🔷','blue diamond'],['🟠','orange circle','🔵','blue circle'],['🟩','green square','🟦','blue square']]
].map(g=>g.map(([a,b,c,d])=>[pic(a,b),pic(c,d)]));
const stories=[
 [['🌱','Plant a seed'],['💧','Water the soil'],['🌿','A sprout grows'],['🌻','A flower blooms']],
 [['🧼','Put soap on hands'],['🫧','Scrub hands'],['🚿','Rinse with water'],['🧻','Dry hands']],
 [['🥣','Mix cake batter'],['🧁','Bake the cake'],['🎂','Decorate the cake'],['🍰','Serve a slice']],
 [['🪺','An egg is in a nest'],['🐣','A chick hatches'],['🐥','The chick grows'],['🐦','The bird flies']],
 [['📄','Get a piece of paper'],['✍️','Write a message'],['✉️','Put it in an envelope'],['📮','Mail the letter']],
 [['🥔','Plant a potato'],['🌿','A plant grows'],['🧺','Harvest potatoes'],['🍟','Cook the potatoes']],
 [['🧦','Put on socks'],['👟','Put on shoes'],['🪢','Tie the laces'],['🚶','Walk outside']],
 [['🪣','Fill a bucket with sand'],['🏖️','Turn the bucket over'],['🏰','A sandcastle appears'],['🚩','Add a little flag']],
 [['🫘','Put beans in a pot'],['💧','Add water'],['🍲','Cook the beans'],['🥄','Eat the soup']],
 [['📦','Put a gift in a box'],['🎁','Wrap the box'],['🎀','Tie a ribbon'],['🙌','Give the gift']]
].map(a=>a.map(x=>pic(...x)));
const gen={};
gen.gt_analogy=d=>{
 // For easier levels, choose everyday associations. Higher levels use change, habitat, and roles.
 const group=relations[pick(d===0?[0,2,4]:d===1?[0,1,2,4]:d===2?[1,3,4,5]:[3,4,5])];
 const pair=shuffle(group),a=pair[0],b=pair.find(x=>x!==a&&x[1].key!==a[1].key)||pair[1],answer=b[1];
 const wrong=unique([...group.map(x=>x[1]),...shuffle(allPics).slice(0,7)]);
 return model('gt_analogy','What goes with the last picture?',a[0].label+' goes with '+a[1].label+'. '+b[0].label+' goes with what? Choose the picture with the same relationship.',[block('First pair',[a[0],a[1]],2),block('Find the missing partner',[b[0],blank],2)],answer,wrong,d===0?3:4)
};
gen.gt_category=d=>{
 const category=pick(d===0?categories.slice(0,4):categories),items=shuffle(category.items),n=d===0?2:3,examples=items.slice(0,n),answer=items[n];
 const wrong=shuffle(categories.filter(c=>c!==category)).map(c=>pick(c.items));
 return model('gt_category','Which picture belongs in this group?','Look at '+examples.map(x=>x.label).join(', ')+'. Which other picture belongs to the same group?',[block('These belong together',examples,n)],answer,wrong,d===0?3:4)
};
gen.gt_rule=d=>{
 const c=rnd(d===0?3:4),s=rnd(d===0?3:4),other=(v,n)=>(v+1+rnd(n-1))%n;
 const all=range(4).flatMap(i=>range(4).map(j=>shape(i,j)));
 let answer,examples,prompt,speech,wrong;
 if(d===0){examples=[shape(c,s),shape(c,other(s,4))];answer=shape(c,other(s,4));const spare=all.filter(x=>x.c===c&&!examples.some(e=>e.key===x.key));answer=pick(spare);prompt='Find another shape with the same color.';speech='Find another '+colors[c][0]+' shape. Choose the same color.';wrong=all.filter(x=>x.c!==c)}
 else if(d===1){examples=[shape(c,s)];answer=shape(c,s);prompt='Find the exact same shape and color.';speech='Find the '+answer.label+'. Match both color and shape.';wrong=all.filter(x=>x.key!==answer.key)}
 else if(d===2){const omit=s;examples=range(4).filter(j=>j!==omit).slice(0,2).map(j=>shape(c,j));answer=shape(c,range(4).find(j=>j!==omit&&!examples.some(e=>e.s===j)));prompt='Same color, but not '+shapes[omit]+'s.';speech='Choose a '+colors[c][0]+' shape that is not a '+shapes[omit]+'.';wrong=all.filter(x=>x.c!==c||x.s===omit)}
 else{const omit=other(c,4);examples=[shape(c,s),shape(other(c,4),s)].filter(x=>x.c!==omit);answer=pick(all.filter(x=>x.s===s&&x.c!==omit));prompt='Find a '+shapes[s]+' that is not '+colors[omit][0]+'.';speech=prompt;wrong=all.filter(x=>x.s!==s||x.c===omit)}
 return model('gt_rule',prompt,speech,[block('Rule examples',examples)],answer,wrong,d===0?3:4)
};
gen.gt_matrix=d=>{
 const n=d===0?2:3,cs=shuffle(range(4)).slice(0,n),ss=shuffle(range(4)).slice(0,n),matrix=range(n*n).map(i=>{
  const r=Math.floor(i/n),c=i%n;return shape(cs[d===3?(r+c)%n:r],ss[d>=2?(r+c)%n:c])
 });
 const missing=d===0?n*n-1:pick(range(n*n).filter(i=>i!==0)),answer=matrix[missing];matrix[missing]=blank;
 const speech='Find the picture that completes the grid. '+range(n).map(r=>'Row '+(r+1)+': '+matrix.slice(r*n,r*n+n).map(x=>x.label).join(', ')+'.').join(' ');
 return model('gt_matrix','Which picture completes the grid?',speech,[block('Find the rule in the rows and columns',matrix,n)],answer,range(4).flatMap(c=>range(4).map(s=>shape(c,s))),4)
};
function transform(tile,turn=0,mirror=false,vertical=false){
 const n=tile.rows,marked=[];tile.cells.forEach((v,i)=>{if(!v)return;let r=Math.floor(i/n),c=i%n;if(mirror){if(vertical)r=n-1-r;else c=n-1-c}for(let k=0;k<turn;k++){[r,c]=[c,n-1-r]}marked.push(r*n+c)});
 return gridTile(n,n,marked)
}
function asymmetry(n,d){
 for(let t=0;t<80;t++){
  const tile=gridTile(n,n,shuffle(range(n*n)).slice(0,n+(d>=2?2:1)));
  const forms=unique(range(4).flatMap(k=>[transform(tile,k),transform(tile,k,true)]));
  if(forms.length===8)return tile;
 }
 return gridTile(n,n,[0,1,n,n*2+1])
}
gen.gt_rotate=d=>{
 const n=d<2?3:4,tile=asymmetry(n,d),turn=d===0?1:d===1?pick([1,2]):pick([1,2,3]),answer=transform(tile,turn);
 return model('gt_rotate','Turn the picture '+turn+' quarter'+(turn===1?'':'s')+' clockwise.','Turn the picture '+turn+' quarter'+(turn===1?'':'s')+' clockwise, to the right. Which picture will you see?',[block('Picture to turn ↻',[tile])],answer,range(4).map(k=>transform(tile,k)),d===0?3:4)
};
gen.gt_mirror=d=>{
 const n=d<2?3:4,tile=asymmetry(n,d),vertical=d>=1&&rnd(2)===1,answer=transform(tile,0,true,vertical),axis=vertical?'top to bottom':'left to right';
 return model('gt_mirror','Flip the picture '+axis+'.','Imagine a mirror. Flip the picture '+axis+'. Which picture is the reflection?',[block(vertical?'Flip ↕':'Flip ↔',[tile])],answer,unique(range(4).flatMap(k=>[transform(tile,k),transform(tile,k,true)])),d===0?3:4)
};
function unfold(n,punches,vertical){const half=n/2,marked=[];for(const [r,c] of punches){
 for(const rr of vertical?[r,n-1-r]:[r])for(const cc of [c,n-1-c])marked.push(rr*n+cc)
}return gridTile(n,n,marked)}
gen.gt_fold=d=>{
 const n=d<2?4:6,vertical=d>=2,rows=vertical?n/2:n,cols=n/2,punchCount=d===0?1:2,points=range(rows*cols),punches=shuffle(points).slice(0,punchCount),asPoints=a=>a.map(i=>[Math.floor(i/cols),i%cols]);
 const answer=unfold(n,asPoints(punches),vertical),wrong=[];
 for(const i of points){const p=punches.filter(v=>v!==i).slice(0,punchCount-1).concat(i);if(new Set(p).size===punchCount)wrong.push(unfold(n,asPoints(p),vertical))}
 const folded=gridTile(rows,cols,punches);
 return model('gt_fold','Open the folded paper. Where are the holes?',vertical?'This is the top-left quarter of folded paper. Open it to the right and then down. Choose the full paper showing all the holes.':'This is the left half of folded paper. Open it to the right. Choose the full paper showing all the holes.',[block(vertical?'Folded twice · open right and down':'Folded in half · open right', [folded])],answer,wrong,4)
};
gen.gt_story=d=>{
 const story=pick(stories),index=d===0?1:d===1?pick([1,2]):pick([1,2,3]),answer=story[index],before=story.slice(0,index),after=d>=2&&index<3?[story[index+1]]:[];
 const examples=[...before,blank,...after],wrong=[...story.filter((_,i)=>i!==index),...shuffle(stories.filter(g=>g!==story)).slice(0,3).map(g=>pick(g))];
 const prompt=after.length?'Which step fits between the pictures?':'What happens next?';
 return model('gt_story',prompt,before.map(x=>x.label).join(', then ')+'. '+(after.length?'Later: '+after[0].label+'. Which step is missing?':'What happens next?'),[block('Put the story in order',examples,Math.min(4,examples.length))],answer,wrong,d===0?3:4)
};
gen.gt_quantity=d=>{
 const base=3+rnd([4,6,8,9][d]),delta=d===0?pick([0,1,-1]):d===1?pick([1,-1,2]):pick([-3,-2,2,3]),answer=base+delta;
 const prompt=delta===0?'Which group has the same number of dots?':'Which group has '+Math.abs(delta)+(Math.abs(delta)===1?' dot':' dots')+(delta>0?' more?':' fewer?');
 return model('gt_quantity',prompt,prompt+' Count the dots in the example, then choose a group.',[block('Count this group',[dots(base)])],dots(answer),[...new Set([Math.max(1,answer-2),Math.max(1,answer-1),answer,answer+1,answer+2])].map(dots),d===0?3:4)
};
gen.gt_scale=d=>{
 const left=d===0?3+rnd(5):d===1?6+rnd(9):d===2?10+rnd(15):20+rnd(21),right=1+rnd(left-1);
 if(d===0)return model('gt_scale','How many dots make both sides equal?','The two sides must have the same number of dots. How many dots should fill the blank?',[block('Left side',[dots(left)]),block('Right side: add to make equal',[dots(right),blank],2)],dots(left-right),[...new Set([0,Math.max(0,left-right-1),left-right+1,left-right+2,left-right+3])].map(dots),3);
 if(d===1)return model('gt_scale','Balance both sides.','The left side is '+left+'. The right side is '+right+' plus a missing number. What number makes both sides equal?',[block('Left side',[num(left)]),block('Right side: add to make equal',[num(right),blank],2)],num(left-right),numericPool(left-right),4);
 const weight=2+rnd(d===2?5:9),boxes=2+rnd(d===2?3:4),extra=1+rnd(5),total=weight*boxes+extra;
 return model('gt_scale','What number does one box stand for?','The left side is '+total+'. The right side is '+boxes+' equal boxes plus '+extra+'. What number is in one box?',[block('Left side',[num(total)]),block('Right side: '+boxes+' equal boxes plus '+extra,[...range(boxes).map(()=>pic('📦','box')),num(extra)],Math.min(3,boxes+1))],num(weight),numericPool(weight),4)
};
const animals=categories[1].items;
gen.gt_logic=d=>{
 const n=d<2?3:d===2?4:5,line=shuffle(animals).slice(0,n),target=d===0?pick([0,n-1]):rnd(n),answer=line[target];
 const clues=range(n-1).map(i=>d>=2&&rnd(2)?line[i+1].label+' is behind '+line[i].label+'.':line[i].label+' is in front of '+line[i+1].label+'.');
 const display=d===0?clues:shuffle(clues);
 const ordinal=['first','second','third','fourth','fifth'][target];
 return model('gt_logic','Who is '+ordinal+' in line?',display.join(' ')+' Who is '+ordinal+' in line?',display.map(t=>block(t,[])),answer,line,n===3?3:4)
};
const directions=[[-1,0,'up'],[1,0,'down'],[0,-1,'left'],[0,1,'right']];
gen.gt_location=d=>{
 const n=d<2?3:4,items=shuffle(allPics).slice(0,n*n),start=rnd(n*n),steps=d===0?1:d===1?2:d===2?3:4;
 let pos=start;const moves=[];
 for(let i=0;i<steps;i++){const r=Math.floor(pos/n),c=pos%n,possible=directions.filter(([dr,dc])=>r+dr>=0&&r+dr<n&&c+dc>=0&&c+dc<n),[dr,dc,name]=pick(possible);pos=(r+dr)*n+c+dc;moves.push(name)}
 const text='Start at the '+items[start].label+'. '+moves.map(m=>'Move one space '+m+'.').join(' ');const answer=items[pos];
 return model('gt_location','Follow the directions. Where do you land?',text+' Which picture do you land on?',[block(text,items,n)],answer,items,d===0?3:4)
};
const help={
 gt_analogy:'Look at how the first two pictures belong together. Choose the missing partner using the same relationship.',
 gt_category:'Look for what the pictures have in common. Choose another member of their group.',
 gt_rule:'Use the color and shape rule. Choose the only option that fits.',
 gt_matrix:'Look across the rows and down the columns. Choose the picture that fits the blank.',
 gt_rotate:'Imagine turning the picture to the right. Choose its new position.',
 gt_mirror:'Imagine flipping the picture in a mirror. Choose the reflection.',
 gt_fold:'Imagine unfolding the paper. Find where all the punch holes will appear.',
 gt_story:'Think about what happens first, next, and last. Choose the missing step.',
 gt_quantity:'Count the dots. Choose the group with the requested amount.',
 gt_scale:'Make the quantities on the two sides equal. Choose the missing amount.',
 gt_logic:'Listen to the clues. Put the animals in order, then choose the requested animal.',
 gt_location:'Start at the named picture and follow the directions. Choose where you land.'
};
// Render the question model without exposing the answer as a marked option.
const el=(tag,cls='',txt='')=>{const n=document.createElement(tag);n.className=cls;if(txt)n.textContent=txt;return n};
function tile(t,answer=false){
 const box=el('span','gt-tile gt-'+t.kind);box.setAttribute('aria-label',t.label);
 if(t.kind==='pic'){box.append(el('span','gt-emoji',t.emoji),el('span','gt-label',t.label))}
 else if(t.kind==='shape'){const glyph=el('span','gt-glyph gt-shape-'+t.shape);glyph.style.backgroundColor=t.color;box.append(glyph)}
 else if(t.kind==='number')box.append(el('span','gt-number',t.label));
 else if(t.kind==='blank')box.append(el('span','gt-number','?'));
 else if(t.kind==='dots'){const g=el('span','gt-dot-board');for(let i=0;i<t.count;i++)g.append(el('span','gt-dot'));if(t.count===0)g.append(el('span','gt-label','0'));box.append(g)}
 else if(t.kind==='grid'){const g=el('span','gt-mini-grid');g.style.setProperty('--gt-cols',t.cols);for(const filled of t.cells)g.append(el('span','gt-mini-cell'+(filled?' gt-filled':'')));box.append(g)}
 return box
}
function render(c,id){
 const q=gen[id](c.d);c.prompt(q.prompt,q.speech);
 const puzzle=el('div','gt-puzzle');for(const b of q.blocks){
  const section=el('div','gt-clue');if(b.label)section.append(el('div','gt-clue-label',b.label));
  if(b.items.length){const row=el('div','gt-clue-items'+(b.cols?' gt-clue-grid':''));if(b.cols)row.style.setProperty('--gt-cols',b.cols);for(const t of b.items)row.append(tile(t));section.append(row)}puzzle.append(section)
 }
 c.root.append(puzzle);
 const row=el('div','gt-options');row.setAttribute('aria-label','Answer choices');c.root.append(row);
 for(const t of q.options){
  const b=el('button','gt-choice');b.type='button';b.setAttribute('aria-label',t.label);b.append(tile(t,true));row.append(b);
  b.addEventListener('click',()=>{if(!c.active())return;if(t.key===q.answer){b.classList.add('correct');c.good('Great thinking!');c.next()}else{b.classList.add('wrong');c.bad('Try again. Look at the clues.');c.later(400,()=>b.classList.remove('wrong'))}})
 }
}
for(const id of Object.keys(gen))window.IAMARAN_MAKERS[id]={help:help[id],rounds:d=>[5,6,7,8][d],play:c=>render(c,id)};
window.IAMARAN_GT={generators:gen};
})();
