(()=>{
'use strict';
// Each tutorial is an independent, fixed example; it never uses or solves a live puzzle.
const mark=(i,h,d)=>d.includes(i)?' td-ok':h.includes(i)?' td-focus':'';
const grid=(items,cols=4,h=[],d=[],extra='')=>'<div class="td-grid '+extra+'" style="--td-cols:'+cols+'">'+items.map((v,i)=>'<span class="td-cell'+mark(i,h,d)+(v==='■'?' td-wall':'')+'">'+(v==='■'?'':v||'&nbsp;')+'</span>').join('')+'</div>';
const choices=(items,h=[],d=[])=>'<div class="td-choices">'+items.map((v,i)=>'<span class="td-option'+mark(i,h,d)+'">'+v+'</span>').join('')+'</div>';
const label=t=>'<div class="td-label">'+t+'</div>';
const big=t=>'<div class="td-big">'+t+'</div>';
const note=t=>'<div class="td-note">'+t+'</div>';
const mini=(title,html)=>'<div class="td-mini">'+label(title)+html+'</div>';
const pair=(a,b)=>'<div class="td-pair">'+a+b+'</div>';
const frame=(text,visual)=>({text,visual});
const tutorial=(name,steps,frames)=>({name,steps,frames});
const sudoku=['1','2','3','?','3','4','1','2','2','1','4','3','4','3','2','1'];
const sudokuFirst=[...sudoku];sudokuFirst[3]='';
const sudokuSolved=[...sudoku];sudokuSolved[3]='4';
const sudokuBoard=(a,h=[],d=[])=>grid(a,4,h,d,'td-sudoku');
const memory=(a,h=[],d=[])=>grid(a,4,h,d);
const face='<div class="td-clock"><i class="n12">12</i><i class="n3">3</i><i class="n6">6</i><i class="n9">9</i><span class="td-hour"></span><span class="td-minute"></span><b></b></div>';
function tangram(placed=false,select=false){return '<div class="td-tangram"><span class="tg-piece tg-one"></span><span class="tg-piece tg-two"></span><span class="tg-piece tg-three '+(placed?'tg-filled':select?'tg-target':'')+'"></span><span class="tg-piece tg-four"></span><span class="tg-piece tg-five"></span><span class="tg-piece tg-six"></span><span class="tg-piece tg-seven"></span></div><div class="td-choices"><span class="td-option '+(select?'td-focus':'')+'">🔺</span><span class="td-option">🔶</span><span class="td-option">🔷</span></div>'}
const maze=['■','■','■','■','■','■','🦄','','','■','■','■','■','','■','■','','','🌈','■','■','■','■','■','■'];
const mazeMove=[...maze];mazeMove[6]='·';mazeMove[7]='🦄';
const mazeWin=[...maze];mazeWin[6]='·';mazeWin[7]='·';mazeWin[8]='·';mazeWin[13]='·';mazeWin[18]='🦄';
const pictureA=['🍎','🐱','🌈','🌻','⭐','🐢','🍌','🦋','🚗'];
const pictureB=[...pictureA];pictureB[4]='🌙';
const pictures=(h=[],d=[])=>pair(mini('Picture A',grid(pictureA,3)),mini('Picture B',grid(pictureB,3,h,d)));
const wordBoard=['C','A','T','B','U','S','D','O','G'];
const palette=['🔴<small>Red</small>','🔵<small>Blue</small>','🟢<small>Green</small>','🟡<small>Yellow</small>'];
const robot=['🤖','','■','■','','','■','','⭐'];
const robotMid=['·','🤖','■','■','','','■','','⭐'];
const robotWin=['·','·','■','■','·','·','■','','🤖'];
const treasure=['🍎','🦋','🌻','🐶','🍇','💎','🍒','🦋','🍋','🌙','🦊','🚗'];
const finder=['🔶','🔷','🔶','🔺','🔵','🔷','🔺','🔶','⭐','🔷','🔴','🟡'];
const starts=['⭐','·','·','·','⭐','·','·','·','⭐'];
const blank=Array(9).fill('·');
const dots=(n)=>'<div class="td-dots">'+(n>=2?'<span class="dot-line line-one"></span>':'')+(n>=3?'<span class="dot-line line-two"></span>':'')+(n>=4?'<span class="dot-line line-three"></span><span class="dot-line line-four"></span>':'')+['1','2','3','4'].map((v,i)=>'<span class="td-dot dot-'+i+(i<n?' td-ok':i===n?' td-focus':'')+'">'+v+'</span>').join('')+'</div>';
const stack=(phase)=>'<div class="td-stack"><div class="stack-base"></div><div class="stack-block stack-bottom"></div><div class="stack-block stack-mid"></div><div class="stack-block '+(phase===0?'stack-moving':phase===1?'stack-aligned':'stack-landed')+'"></div></div>'+choices(['⬇ Drop block'],phase===1?[0]:[],phase===2?[0]:[]);
const cups=(ball=-1,highlight=-1,ok=-1)=>grid([0,1,2].map(i=>i===ball?'⚽':'🥤'),3,highlight<0?[]:[highlight],ok<0?[]:[ok]);
const traffic=(color)=>'<div class="td-traffic">'+['red','yellow','green'].map((c,i)=>'<span class="light '+c+(c===color?' active':'')+'">'+['STOP','WAIT','GO'][i]+'</span>').join('')+'</div>'+choices(['TAP!'],color==='green'?[0]:[]);
window.IAMARAN_TUTORIALS={
 sudoku:tutorial('Starry Sudoku',[
  'Tap an empty square.','Use numbers one, two, three and four. Each row, column and little two-by-two box must have each number just once.','Tap the number that fits. A green square is correct. Red means try again.'
 ],[
  frame('Tap the empty square in the top right.',sudokuBoard(sudokuFirst,[3])+choices(['1','2','3','4'])),
  frame('This row has one, two and three. It needs four. Check the column and little box too.',sudokuBoard(sudoku,[3])+choices(['1','2','3','4'],[3])),
  frame('Tap four. Nice work! Fill the other empty squares the same way.',sudokuBoard(sudokuSolved,[],[3])+note('✓ Correct!'))
 ]),
 memory:tutorial('Memory Match',['Tap any card to turn it over.','Tap another card. If the two pictures match, you keep the pair.','If they do not match, remember where they are and try again. Find every pair.'],[
  frame('Tap a card to reveal its picture.',memory(['?','?','?','?','?','?','?','?'],[0])),
  frame('A fox! Now tap another card to look for its match.',memory(['🦊','?','?','?','?','?','?','?'],[5])),
  frame('Two foxes match. Now find all the other pairs.',memory(['🦊','?','?','?','?','🦊','?','?'],[],[0,5])+note('✓ Matching pair!'))
 ]),
 pattern:tutorial('Pattern Challenge',['Look at the shapes from left to right.','Find the part that repeats.','Tap the shape that belongs in the empty spot.'],[
  frame('Red circle, blue square, red circle, blue square. What comes next?',grid(['🔴','🟦','🔴','🟦','?'],5,[4])),
  frame('The pattern repeats red, blue. Choose the red circle.',grid(['🔴','🟦','🔴','🟦','?'],5,[4])+choices(['🟡','🔴','🟦','⭐'],[1])),
  frame('The red circle completes the pattern.',grid(['🔴','🟦','🔴','🟦','🔴'],5,[],[4])+note('✓ Correct!'))
 ]),
 tangram:tutorial('Tangram Puzzle',['Look at the shapes and their empty spaces.','Tap a piece in the tray, then tap a matching space in the picture or its numbered button.','Keep fitting all seven pieces.'],[
  frame('Choose a piece from the tray. Look at its size and shape.',tangram(false,false)),
  frame('Tap the triangle, then tap the matching triangle space.',tangram(false,true)),
  frame('The piece fits! Continue with the remaining shapes.',tangram(true,false)+note('✓ Perfect fit!'))
 ]),
 maze:tutorial('Maze Adventure',['Move the unicorn using the arrow buttons or by tapping a square next to it.','Do not walk through the purple walls.','Find a path to the rainbow.'],[
  frame('The unicorn wants to reach the rainbow. Purple blocks are walls.',grid(maze,5)+choices(['↑','←','↓','→'],[3])),
  frame('Tap right to move to the next open square.',grid(mazeMove,5,[7])+choices(['↑','←','↓','→'],[2])),
  frame('Follow the open path all the way to the rainbow.',grid(mazeWin,5,[],[18])+note('✓ Rainbow reached!'))
 ]),
 difference:tutorial('Spot the Difference',['Look carefully at both pictures.','Find an item that changed from Picture A to Picture B.','Tap that item in Picture B. Find all the differences.'],[
  frame('Look at the two pictures. One picture has a star where the other has a moon.',pictures()),
  frame('Tap the moon in Picture B. That is the changed picture.',pictures([4])),
  frame('The difference turns green. Keep finding all the changes.',pictures([],[4])+note('✓ Difference found!'))
 ]),
 math:tutorial('Math Adventure',['Read the number problem.','Add, subtract, or multiply the numbers. You can count on your fingers if it helps.','Tap the answer you think is right.'],[
  frame('Two plus three. Count the two apples and three more apples.',big('2 + 3 = ?')+label('🍎 🍎 + 🍎 🍎 🍎')),
  frame('There are five apples altogether. Tap five.',big('2 + 3 = ?')+choices(['4','5','6','7'],[1])),
  frame('Two plus three equals five. Great job!',big('2 + 3 = 5')+choices(['4','5','6','7'],[],[1]))
 ]),
 number:tutorial('Missing Number',['Look at the numbers in order.','Find how much the numbers go up or down each time.','Choose the number that belongs in the empty spot.'],[
  frame('Two, four, six, eight. What number comes next?',grid([2,4,6,8,'?'],5,[4])),
  frame('Each number goes up by two. Eight plus two is ten.',grid([2,4,6,8,'?'],5,[4])+choices([9,10,11,12],[1])),
  frame('Ten completes the sequence.',grid([2,4,6,8,10],5,[],[4]))
 ]),
 clock:tutorial('Time Master',['Look at the short purple hand. It tells the hour.','Look at the long orange hand. It tells the minutes.','Tap the digital time that matches the clock.'],[
  frame('The short purple hand points to three. The long orange hand points to twelve.',face+note('Short hand = hour · Long hand = minutes')),
  frame('When the long hand is at twelve, it is exactly on the hour. Choose three o’clock.',face+choices(['2:00','3:00','4:00'],[1])),
  frame('It is three o’clock! The time is three zero zero.',face+choices(['2:00','3:00','4:00'],[],[1]))
 ]),
 shop:tutorial('Little Shopkeeper',['Look at the price and the amount the customer pays.','Take the price away from the money paid.','Tap the amount of change the customer should get.'],[
  frame('An apple costs two dollars. The customer pays five dollars.',big('🍎')+pair(mini('Price',big('$2')),mini('Paid',big('$5')))),
  frame('Five minus two leaves three dollars. Tap three dollars.',big('$5 − $2 = ?')+choices(['$1','$2','$3','$4'],[2])),
  frame('Give the customer three dollars in change.',big('$3')+note('✓ Correct change!'))
 ]),
 spelling:tutorial('Spelling Bee',['Look at the picture, or tap Listen to hear the word.','Tap the letters in the right order to spell it.','Use Undo if you need to change a letter.'],[
  frame('This is a cat. Tap Listen if you need to hear the word.',big('🐱')+grid(['?','?','?'],3)+choices(['T','C','A','P'],[1])),
  frame('Cat begins with C. Then tap A, then T.',big('🐱')+grid(['C','?','?'],3,[1])+choices(['T','A','P'],[1])),
  frame('C, A, T spells cat. Well done!',big('🐱')+grid(['C','A','T'],3,[],[0,1,2]))
 ]),
 words:tutorial('Word Search',['Look at the word list and find one word in the letters.','Tap its first and last letters, tap letters in order, or drag along a straight line.','Find every word on the list.'],[
  frame('The word list says CAT. Look for C, A, T together.',label('Find: CAT')+grid(wordBoard,3)),
  frame('Tap C then T, tap C-A-T one letter at a time, or drag from C to T.',label('Find: CAT')+grid(wordBoard,3,[0,2])),
  frame('The whole word turns green. Find the next word.',label('✓ CAT')+grid(wordBoard,3,[],[0,1,2]))
 ]),
 phonics:tutorial('Phonics Challenge',['Look at the picture or tap Listen.','Think about the first sound in the word.','Tap the letter or letters that make that sound.'],[
  frame('Listen to the word. Cat.',big('🐱')+choices(['🔊 Listen'])),
  frame('Cat begins with the sound kuh. Choose the letter C.',big('🐱')+choices(['B','C','D','F'],[1])),
  frame('C is the first letter in cat.',big('🐱')+choices(['B','C','D','F'],[],[1]))
 ]),
 color:tutorial('Color Memory',['Watch the colored tiles light up.','Wait until the game says it is your turn.','Tap the colors in exactly the same order.'],[
  frame('Watch the first color light up. Red.',grid(palette,2,[0],[],'td-colors')),
  frame('Now blue lights up. Remember red, then blue.',grid(palette,2,[1],[],'td-colors')),
  frame('Your turn! Tap red, then blue, in that order.',grid(palette,2,[],[0,1],'td-colors')+choices(['1. 🔴','2. 🔵'])+note('✓ Sequence complete'))
 ]),
 pet:tutorial('Magical Pet',['Read what your unicorn wants.','Tap the matching care button: feed, brush, play, rest, dress, or decorate.','Keep helping until its happiness bar is full.'],[
  frame('Your unicorn feels hungry. It wants you to feed it.',big('🦄')+label('Your unicorn wants: Feed')+choices(['🍎 Feed','⚽ Play','🌙 Rest'],[0])),
  frame('Tap Feed. The happiness bar goes up!',big('🦄🍎')+'<div class="td-meter"><i style="width:50%"></i></div>'+note('Happiness: 50%')),
  frame('Follow the next request until the happiness bar is full.',big('🦄')+'<div class="td-meter"><i style="width:100%"></i></div>'+note('✓ Happy unicorn!'))
 ]),
 code:tutorial('Little Programmer',['Look at the robot, the walls, and the star.','Add arrows in the order the robot should move.','Tap Run. If it bumps into a wall, change the commands and try again.'],[
  frame('Help the robot reach the star. Choose right first, then down.',grid(robot,3)+choices(['↑','←','↓','→'],[3])),
  frame('Add the full arrow list: right, down, right, down. Then tap Run.',grid(robotMid,3,[1])+choices(['→','↓','→','↓'])+choices(['▶ Run'],[0])),
  frame('The robot follows the arrows and reaches the star.',grid(robotWin,3,[],[8])+note('✓ Program worked!'))
 ]),
 hidden:tutorial('Hidden Object Hunt',['Look at the treasures you need to find.','Search the picture for those same objects.','Tap every copy of each target treasure.'],[
  frame('Find the two butterflies hiding in the picture.',label('Find: 🦋 🦋')+grid(treasure,4)),
  frame('Here is one butterfly. Tap it.',label('Find: 🦋 🦋')+grid(treasure,4,[1])),
  frame('Tap the second butterfly. Find all the treasures.',label('✓ 🦋 🦋')+grid(treasure,4,[],[1,7]))
 ]),
 odd:tutorial('Odd One Out',['Look at all the pictures or symbols.','One is different from the others.','Tap the different one.'],[
  frame('Most of these pictures are apples. One is different.',grid(['🍎','🍎','🍎','🍎','🍓','🍎','🍎','🍎','🍎'],3)),
  frame('The strawberry is the only different picture. Tap it.',grid(['🍎','🍎','🍎','🍎','🍓','🍎','🍎','🍎','🍎'],3,[4])),
  frame('You found the odd one out!',grid(['🍎','🍎','🍎','🍎','🍓','🍎','🍎','🍎','🍎'],3,[],[4]))
 ]),
 traffic:tutorial('Red Light, Green Light',['Wait while the light is red or yellow.','When the light turns green, tap the TAP button once.','Keep watching for the next green light.'],[
  frame('Red means stop. Do not tap.',traffic('red')),
  frame('Yellow means wait. Not yet!',traffic('yellow')),
  frame('Green means go. Tap now, just once!',traffic('green')+note('✓ Great timing!'))
 ]),
 cups:tutorial('Find the Hidden Ball',['Watch which cup has the ball.','Follow that cup while the cups swap places.','When they stop, tap the cup hiding the ball.'],[
  frame('Look! The ball starts under the middle cup.',cups(1,1)),
  frame('Watch the cups move. The middle cup swaps with the right cup.',cups(-1,2)+note('Middle cup moves right →')),
  frame('Choose the right cup. The ball is there!',cups(2,-1,2)+note('✓ Ball found!'))
 ]),
 dots:tutorial('Connect the Dots',['Find the dot marked number one and tap it.','Tap two, then three, then each number in order.','All the connected dots will reveal a picture.'],[
  frame('Start at dot number one.',dots(0)),
  frame('Tap two, then three. A line appears between each dot.',dots(2)),
  frame('Keep tapping the numbers in order. The shape is complete!',dots(4)+note('✓ Picture revealed!'))
 ]),
 listen:tutorial('Listen and Match',['Tap Listen to hear a sound.','Think about which animal or object makes that sound.','Tap the matching picture. You can listen again or show the sound as text.'],[
  frame('Tap Listen. Meow, meow!',big('👂')+choices(['🔊 Listen to sound'],[0])),
  frame('Which animal says meow? Choose the cat.',choices(['🐶','🐱','🐄','🐸'],[1])),
  frame('The cat makes the sound meow.',choices(['🐶','🐱','🐄','🐸'],[],[1])+note('✓ Correct!'))
 ]),
 finder:tutorial('Focus Finder',['Look at the target symbol at the top.','Search the board for exactly the same symbol.','Tap all the matching symbols, not the similar ones.'],[
  frame('Find every orange diamond. Ignore blue diamonds and circles.',label('Target: 🔶')+grid(finder,4)),
  frame('Tap this orange diamond first.',label('Target: 🔶')+grid(finder,4,[0])),
  frame('Tap all the other orange diamonds. You found them!',label('Target: 🔶')+grid(finder,4,[],[0,2,7]))
 ]),
 position:tutorial('Remember the Position',['Watch where the stars appear in the grid.','When the stars disappear, remember their squares.','Tap every square where a star was.'],[
  frame('Remember the three squares with stars.',grid(starts,3)),
  frame('The stars disappear. Can you remember where they were?',grid(blank,3,[0])),
  frame('Tap the three squares that had stars. Well done!',grid(starts,3,[],[0,4,8]))
 ]),
 instructions:tutorial('Follow the Instructions',['Read or tap the speaker to hear the instructions.','Remember the order while the instructions are shown.','When it is your turn, tap the matching buttons in that order.'],[
  frame('Remember: tap the blue circle, then the green circle.',label('1. Blue circle · 2. Green circle')+choices(['🔴','🔵','🟢','🟡'])),
  frame('Your turn. Tap the blue circle first.',choices(['🔴','🔵','🟢','🟡'],[1])),
  frame('Now tap the green circle. You followed both steps!',choices(['🔴','🔵','🟢','🟡'],[],[1,2]))
 ]),
 balance:tutorial('Balance Tower',['Watch the block move left and right.','When the moving block is above the tower, tap Drop block.','Keep stacking blocks carefully until you reach the goal.'],[
  frame('Watch the moving block above the tower.',stack(0)),
  frame('The block is lined up with the tower. Tap Drop block now.',stack(1)),
  frame('The block lands on top! Repeat to build a tall tower.',stack(2)+note('✓ Block stacked!'))
 ])
};
})();
