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
 ['balance','Balance Tower','🧱','Focus & Concentration','Stack moving blocks carefully.','pink'],
 ['gt_analogy','Picture Relationships','🔗','GT & Reasoning','Find the missing picture partner.','sky'],
 ['gt_category','Category Detective','🧺','GT & Reasoning','Discover what belongs together.','mint'],
 ['gt_rule','Shape Rule Detective','🔷','GT & Reasoning','Match a color and shape rule.','lilac'],
 ['gt_matrix','Visual Matrix','🧩','GT & Reasoning','Complete a grid using its rule.','peach'],
 ['gt_story','Story Sequence','📖','GT & Reasoning','Put picture events in order.','pink'],
 ['gt_quantity','Quantity Detective','🔢','GT & Reasoning','Compare groups of dots.','mint'],
 ['gt_scale','Balance the Scale','⚖️','GT & Reasoning','Find the missing amount to make both sides equal.','peach'],
 ['gt_location','Location Logic','🧭','GT & Reasoning','Follow clues to the right picture.','sky'],
 ['gt_rotate','Shape Rotation','🔄','GT & Reasoning','Imagine turning a picture.','sky'],
 ['gt_mirror','Mirror Match','🪞','GT & Reasoning','Find the flipped picture.','pink'],
 ['gt_logic','Logic Clue Challenge','🕵️','GT & Reasoning','Use clues to work out an order.','mint'],
 ['gt_fold','Fold & Punch','📄','GT & Reasoning','Imagine unfolding paper with holes.','lilac']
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

window.IAMARAN_GT_CATEGORY='GT & Reasoning';
window.IAMARAN_GT_GRADES=[
 {id:'all',label:'All grade levels',rank:null,level:null,tip:'Choose any GT game and difficulty.'},
 {id:'prek',label:'Pre-K (ages 4–5)',rank:0,level:0,tip:'Start with picture matching, categories, counting and simple relationships.'},
 {id:'k',label:'Kindergarten',rank:1,level:0,tip:'Try visual reasoning and simple clues. A grown-up can help.'},
 {id:'g12',label:'Grades 1–2',rank:2,level:1,tip:'Explore longer sequences, matrices, rotations and paper folds.'},
 {id:'g35',label:'Grades 3–5',rank:3,level:2,tip:'Try harder clues, multi-step reasoning and spatial puzzles.'},
 {id:'g5plus',label:'Grades 5+ / challenge',rank:4,level:3,tip:'Try Expert for longer and more complex reasoning challenges.'}
];
const gtMinimum={gt_analogy:0,gt_category:0,gt_rule:0,gt_matrix:0,gt_story:0,gt_quantity:0,gt_scale:0,gt_location:0,gt_rotate:1,gt_mirror:1,gt_logic:1,gt_fold:2};
window.IAMARAN_GAMES.filter(g=>g.category===window.IAMARAN_GT_CATEGORY).forEach(g=>{
 g.gtMinGrade=gtMinimum[g.id];g.gtGradeLabel=['Pre-K+','Kindergarten+','Grade 1+'][g.gtMinGrade];
 g.ageFrom=[4,5,6][g.gtMinGrade];
 g.recommendedGroups=[...(g.ageFrom<=5?['4-5']:[]),'6-8','9-12','13-17','18+'];
});
