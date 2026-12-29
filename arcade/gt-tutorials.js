(()=>{
'use strict';
// Fixed teaching examples, separate from the randomized game.
const grid=(items,cols=3,focus=-1,ok=-1)=>'<div class="td-grid" style="--td-cols:'+cols+'">'+items.map((v,i)=>'<span class="td-cell'+(i===ok?' td-ok':i===focus?' td-focus':'')+'">'+v+'</span>').join('')+'</div>';
const options=(items,focus=-1,ok=-1)=>'<div class="td-choices">'+items.map((v,i)=>'<span class="td-option'+(i===ok?' td-ok':i===focus?' td-focus':'')+'">'+v+'</span>').join('')+'</div>';
const label=t=>'<div class="td-label">'+t+'</div>';
const note=t=>'<div class="td-note">'+t+'</div>';
const cells=(r,c,filled)=>grid(Array.from({length:r*c},(_,i)=>filled.includes(i)?'🟪':'⬜'),c);
const tiny=(r,c,filled)=>'<span class="td-gt-mini" style="--td-gt-cols:'+c+'">'+Array.from({length:r*c},(_,i)=>'<i class="'+(filled.includes(i)?'td-gt-filled':'')+'"></i>').join('')+'</span>';
function sample(id,name,steps,question,board,answers,correct,reason){
 const make=(text,visual)=>({text,visual});
 window.IAMARAN_TUTORIALS[id]={name,steps,frames:[
  make('Example: '+question, label(question)+board+options(answers)),
  make(reason,label(question)+board+options(answers,correct)),
  make('Choose the highlighted answer. Great thinking!',label(question)+board+options(answers,-1,correct)+note('✓ Correct!'))
 ]};
}
sample('gt_analogy','Picture Relationships',['Look at the first pair of pictures.','Think about how they belong together.','Choose the missing partner using a similar relationship.'],'Cap goes on a head. A glove goes on what?',grid(['🧢','🧑','🧤','?'],2),['👁️','✋','🦶'],1,'A cap goes on your head, and a glove goes on your hand. The relationship is clothing and body part.');
sample('gt_category','Category Detective',['Look at the example pictures.','Think about what they have in common.','Tap another member of the same group.'],'Which picture belongs?',grid(['🍎','🍌','🍐'],3),['🚗','🍇','🐶'],1,'The examples are fruits. Grapes are also a fruit.');
sample('gt_rule','Shape Rule Detective',['Look at the rule and the shapes.','Check the color and shape of each choice.','Pick the only choice that follows the rule.'],'Find another red shape.',grid(['🔴','🔺'],2),['🔵','🟥','🟢'],1,'The red square has the same color as the examples.');
sample('gt_matrix','Visual Matrix',['Study the rows and columns.','Notice what changes and what stays the same.','Select the picture for the empty square.'],'Complete the grid.',grid(['🔴','🟥','🔵','?'],2),['🟦','🟩','🟥'],0,'Each row has one color, and each column has one shape. The empty square should be blue.');
sample('gt_story','Story Sequence',['Look at the pictures and listen to the story.','Think about which event happens next or between the others.','Choose the missing event.'],'What happens after planting and watering?',grid(['🌱','💧','?'],3),['🥣','🌿','🧤'],1,'After a seed is planted and watered, a sprout can grow.');
sample('gt_quantity','Quantity Detective',['Count the dots in the example.','Listen for same, more or fewer.','Choose the group with that number of dots.'],'Which group has one more dot?',label('Example')+grid(['●','●','●'],3),['●●','●●●●','●●●'],1,'There are three dots. One more makes four.');
sample('gt_scale','Balance the Scale',['Look at the amounts on both sides.','Work out what is missing to make them equal.','Choose the amount that balances both sides.'],'Both sides must equal five.',label('Left: ●●●●●')+label('Right: ●● + ?'),['●','●●●','●●●●'],1,'The right side already has two dots. Three more makes five.');
sample('gt_location','Location Logic',['Find the named starting picture.','Move one square at a time in the stated direction.','Choose the picture where you land.'],'Start at the apple. Move right one square.',grid(['🐢','🐶','🌙','🍓','🍎','🦄','🚗','🐱','🍇'],3,4),['🐱','🦄','🍓'],1,'The unicorn is one space to the right of the apple.');
sample('gt_rotate','Shape Rotation',['Look carefully at the filled squares.','Imagine turning the picture clockwise.','Choose the turned shape, not a mirror image.'],'Turn one quarter turn clockwise.',cells(3,3,[0,3,6,7]),[tiny(3,3,[0,3,6,7]),tiny(3,3,[0,1,2,3]),tiny(3,3,[1,2,5,8])],1,'The long vertical part turns into a horizontal part at the top.');
sample('gt_mirror','Mirror Match',['Look at the picture and the flip direction.','Imagine the picture reflected in a mirror.','Choose the reflection, not a different turn.'],'Flip from left to right.',cells(3,3,[0,3,4,7]),[tiny(3,3,[0,3,4,7]),tiny(3,3,[2,4,5,7]),tiny(3,3,[0,1,5,8])],1,'A square on the left moves to the corresponding position on the right.');
sample('gt_logic','Logic Clue Challenge',['Listen to each clue about the order.','Put the animals in a line in your mind.','Choose the animal in the requested position.'],'Who is first in line?',label('The fox is in front of the cat.')+label('The cat is in front of the dog.'),['🐱','🦊','🐶'],1,'The fox comes before the cat, and the cat comes before the dog.');
sample('gt_fold','Fold & Punch',['Look at the folded part of the paper and its holes.','Imagine opening the paper in the stated direction.','Choose the full sheet with matching holes.'],'Open the folded half to the right.',cells(4,2,[0]),[tiny(4,4,[0,1]),tiny(4,4,[0,3]),tiny(4,4,[0,12])],1,'The leftmost hole gets a matching hole on the far right when the paper opens.');
})();
