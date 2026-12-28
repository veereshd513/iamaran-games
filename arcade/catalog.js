window.IAMARAN_GAMES = [
 ['memory','Memory Match','🦊','Logic & Brain','Find matching pairs.','mint'],
 ['pattern','Pattern Challenge','🔶','Logic & Brain','Choose what comes next.','peach'],
 ['tangram','Tangram Puzzle','🧩','Logic & Brain','Fit shapes into pictures.','lilac'],
 ['maze','Maze Adventure','🦄','Logic & Brain','Guide your unicorn to the rainbow.','pink'],
 ['difference','Spot the Difference','🔍','Logic & Brain','Find what changed in the pictures.','sky'],
 ['math','Math Adventure','🚀','Mathematics','Solve fun number adventures.','sky'],
 ['number','Missing Number','🔢','Mathematics','Fill the missing number.','mint'],
 ['clock','Time Master','🕒','Mathematics','Read the clock.','peach'],
 ['shop','Little Shopkeeper','🛒','Mathematics','Count coins and make change.','pink'],
 ['spelling','Spelling Bee','🐝','English & Language','Listen and build a word.','peach'],
 ['words','Word Search','🔤','English & Language','Find the hidden words.','sky'],
 ['phonics','Phonics Challenge','📚','English & Language','Match sounds and letters.','lilac'],
 ['color','Color Memory','🌈','Creativity & Technology','Repeat the color sequence.','pink'],
 ['pet','Magical Pet','🦄','Creativity & Technology','Care for your own magical friend.','lilac'],
 ['code','Little Programmer','🤖','Creativity & Technology','Program a robot to reach its goal.','mint'],
 ['hidden','Hidden Object Hunt','🦋','Focus & Concentration','Spot the hidden treasures.','mint'],
 ['odd','Odd One Out','🍓','Focus & Concentration','Find the one that is different.','peach'],
 ['traffic','Red Light, Green Light','🚦','Focus & Concentration','Tap only when it is green.','mint'],
 ['cups','Find the Hidden Ball','🥤','Focus & Concentration','Track the moving cup.','sky'],
 ['dots','Connect the Dots','✏️','Focus & Concentration','Connect numbers to reveal a picture.','pink'],
 ['listen','Listen and Match','👂','Focus & Concentration','Listen and identify the sound.','lilac'],
 ['finder','Focus Finder','🎯','Focus & Concentration','Find every matching symbol.','sky'],
 ['position','Remember the Position','⭐','Focus & Concentration','Remember where the stars were.','peach'],
 ['instructions','Follow the Instructions','🧭','Focus & Concentration','Follow the steps in order.','lilac'],
 ['balance','Balance Tower','🧱','Focus & Concentration','Stack moving blocks carefully.','pink']
].map(([id,name,icon,category,description,tone])=>({id,name,icon,category,description,tone}));

// Age bands are recommendations only. No date of birth or exact age is required.
window.IAMARAN_AGE_GROUPS = [
 {id:'all',label:'All ages',level:null,tip:'Choose any difficulty. Ages 4–5 may need a grown-up to help.'},
 {id:'4-5',label:'4–5 years',level:0,tip:'Beginner: start on Easy with a grown-up nearby.'},
 {id:'6-8',label:'6–8 years',level:0,tip:'Start on Easy and move up when ready.'},
 {id:'9-12',label:'9–12 years',level:1,tip:'Try Medium, then Hard as you gain confidence.'},
 {id:'13-17',label:'13–17 years',level:2,tip:'Try Hard challenges in logic, speed and memory.'},
 {id:'18+',label:'18+ years',level:3,tip:'Try Expert for a more challenging casual puzzle session.'}
];
const ageMinimums={memory:4,pattern:4,tangram:6,maze:4,difference:4,math:6,number:6,clock:6,shop:7,spelling:5,words:6,phonics:4,color:4,pet:4,code:6,hidden:4,odd:4,traffic:4,cups:4,dots:4,listen:4,finder:4,position:4,instructions:5,balance:5};
const olderPicks=new Set(['memory','pattern','tangram','maze','difference','math','number','words','color','code','hidden','odd','traffic','cups','finder','position','instructions','balance']);
window.IAMARAN_GAMES.forEach(g=>{
 g.ageFrom=ageMinimums[g.id];
 g.recommendedGroups=[
  ...(g.ageFrom<=5?['4-5']:[]),
  ...(g.ageFrom<=8?['6-8']:[]),
  '9-12',
  ...(olderPicks.has(g.id)?['13-17','18+']:[])
 ];
});
window.IAMARAN_SUDOKU={id:'sudoku',name:'Starry Sudoku',ageFrom:6,recommendedGroups:['6-8','9-12','13-17','18+'],fixedDifficulty:true};
