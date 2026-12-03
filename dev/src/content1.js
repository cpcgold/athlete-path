/* ================= CONTENT 1: skills, voices, situations ================= */
const SPE={b:"⚾",f:"🏈",k:"🏀",s:"⚽",g:"🎮",l:"🏅"};
const SPN={b:"Baseball",f:"Football",k:"Basketball",s:"Soccer"};
const CON={
 NEXT:{n:"Next play",e:"⏭️"},RESET:{n:"The reset",e:"🌬️"},YET:{n:"Not yet",e:"⏳"},REPS:{n:"Daily reps",e:"🔁"},
 COACH:{n:"Coachable",e:"👂"},TEAM:{n:"Teammate",e:"🤝"},CONTROL:{n:"Control",e:"🎛️"},CLASS:{n:"Class",e:"🏅"},
 CLUTCH:{n:"Clutch",e:"🦋"},VOICE:{n:"Inner coach",e:"🗣️"},EFFORT:{n:"Hustle",e:"💨"},GAMER:{n:"Gamer cool",e:"🎮"},IQ:{n:"Sports IQ",e:"🧠"}
};
/* what a pro tells himself (right answers for "what do you tell yourself?") */
const TALK={
 NEXT:["Flush it. Next play.","So what? Next one.","That one's gone. Lock in.","Shake it off. I'm good."],
 RESET:["Breathe. Slow it down.","Deep breath. I'm good.","Slow is smooth."],
 YET:["Not yet. Keep working.","I'm still learning this.","Hard means I'm growing."],
 CLUTCH:["One play at a time.","Nerves mean I'm ready.","I've done the work."],
 GAMER:["It's a game. Next play.","Pause. Breathe. Play on.","Stay cool. There's time."],
 CONTROL:["Control what I can.","My effort. My attitude.","Not mine to fix. Next play."],
 EFFORT:["Hustle never slumps.","Effort is my superpower.","Finish strong."]
};
/* the heckler's voice (wrong answers) */
const HECK={
 NEXT:["I stink.","I always mess up.","I'm the worst.","Now I HAVE to be perfect."],
 RESET:["Go faster! Hurry!","I can't calm down.","Just get mad.","Hold my breath."],
 YET:["I'll never get it.","I'm just bad at this.","Too hard. Skip it.","Some kids are born good. Not me."],
 CLUTCH:["Don't mess up. Don't mess up.","I hope it's not me.","I can't do this.","What if I blow it?"],
 GAMER:["This game cheats!","Rage quit!","I'm trash at this.","Smash the controller!"],
 CONTROL:["It's not fair!","The ref hates us.","Nothing I can do. Give up.","Everybody's against me."],
 EFFORT:["Why bother?","Too tired. I'll walk.","Somebody else will get it.","It doesn't matter."]
};
/* generic good moves, used as the second "pro" option in spot-the-trap */
const GOODACT={
 NEXT:["Flush it. Next play.","Deep breath. Lock back in."],RESET:["Slow breath. Reset.","Chin up. Routine time."],
 YET:["Keep practicing it.","Ask Coach for a tip."],REPS:["Do a few reps every day.","Do it the right way."],
 COACH:["Listen. Then try it.","Say 'Yes, Coach.'"],TEAM:["Pick up my teammate.","Cheer for my team."],
 CONTROL:["Lock in on my effort.","Let it go. Next play."],CLASS:["Say 'good game.'","Keep my head up."],
 CLUTCH:["Breathe. One play at a time.","Trust my practice."],VOICE:["Talk to myself like a teammate.","Remember my hard work."],
 EFFORT:["Give full effort.","Hustle anyway."],GAMER:["Breathe. Keep playing.","Say 'GG.'"]
};
const TMGOOD=["'I got you. Next one.'","'Shake it off. You're good.'","'We need you. Next play.'","'Happens to everybody. Let's go.'","'Forget it. We got this.'"];
const TMBAD=["'Nice one, butterfingers.'","'Ugh! Come ON!'","'You just lost us the game.'","'Why are you even playing?'"];
const TMBAD2=["Say nothing. Roll my eyes. 🙄","Turn my back on him.","Sigh really loud.","Tell Coach to bench him."];
const SELFOK={NEXT:1,RESET:1,YET:1,CLUTCH:1,GAMER:1,CONTROL:1,EFFORT:1};

/* [sport, situation, pro move, trap 1, trap 2, why, teammate version, flags(1=no self-talk frame, 2=no trap frame)] */
const RAW={
NEXT:[
["b","You walk the first batter.","Deep breath. Attack the next guy.","Throw the next one extra hard.","Kick the dirt and pout.","One walk is no big deal. Get the next guy.","Your pitcher walks the first batter."],
["b","A kid crushes a homer off you. 😳","Tip your cap. Next batter.","Stare at the ground all inning.","Ask Coach to take you out.","Every pitcher gives up bombs. Even legends."],
["b","A grounder rolls right through your legs.","Chase it down! Then next play.","Freeze and hide your face.","Throw your glove.","The play isn't over. Hustle first.","A grounder rolls through your shortstop's legs."],
["b","You strike out looking.","Jog back. Cheer the next hitter.","Slam your bat down.","Yell at the ump.","The best hitters fail 7 out of 10 times.","Your buddy strikes out looking."],
["b","You hit a batter by accident.","Check he's okay. Then next pitch.","Say sorry ten times.","Never throw inside again.","It happens to every pitcher. Reset."],
["b","You drop an easy pop fly.","Grab it and throw it in fast!","Yell 'I stink!'","Blame the sun.","Finish the play. Flush it after.","Your teammate drops an easy pop fly."],
["b","You throw three balls in a row.","Same smooth motion. Hit the glove.","Aim it super carefully.","Close your eyes and chuck it.","Don't aim it. Trust your throw."],
["b","You get picked off at first base.","Hustle off. Cheer the next hitter.","Argue with the ump.","Sit alone and sulk.","Flush it. Your team still needs you."],
["f","You throw an interception.","Chase him down! Then next drive.","Stomp off the field.","Blame your receiver.","Great QBs throw picks too. Next drive.","Your QB throws an interception."],
["f","You drop a wide-open pass.","Clap once. Want the next one.","Hope they never throw to you again.","Say the ball was slippery.","Wanting the ball again? That's a pro.","Your receiver drops a wide-open pass."],
["f","You miss the flag and he scores.","Line up. Get the next one.","Flop down on the grass.","Yell at your teammates.","The next snap is a brand-new chance.","Your teammate misses the flag and they score."],
["f","You fumble the snap.","Jump on the ball! Next play.","Stand there shocked.","Point at the center.","Ball first. Feelings later."],
["f","Your team is down by three touchdowns.","Win the next play. Just that one.","Stop trying. It's over.","Go for a hero play every snap.","Comebacks start with one play."],
["k","You shoot an airball. The crowd goes 'ooooh.'","Sprint back on defense.","Never shoot again.","Pretend your shoe is untied.","Shooters keep shooting.","Your teammate shoots an airball."],
["k","You miss two free throws in a row.","Get back. Lock in on defense.","Punch the ball.","Hang your head.","Even pros miss two sometimes."],
["k","You dribble the ball off your foot.","Hustle back. Hands up.","Stand there and groan.","Blame the floor.","Turnovers happen. Defense can't wait.","Your point guard dribbles it off his foot."],
["k","Your shot gets blocked. Hard.","Get the ball. Go again.","Stop driving to the hoop.","Call him a name.","Blocked? So what. Attack again."],
["k","You miss a wide-open layup.","Go get the rebound!","Cover your face.","Say 'I can't do anything right.'","Miss. Rebound. Score. That's next play.","Your teammate misses a wide-open layup."],
["s","You miss a wide-open goal.","Run back. Win the ball again.","Lie down on the grass.","Stop shooting for the day.","Strikers miss a lot. They keep shooting.","Your striker misses a wide-open goal."],
["s","The keeper saves your penalty kick.","Chase the rebound!","Drop to your knees.","Kick the goalpost.","The ball is still alive. Go get it."],
["s","You kick it into your OWN goal. 😬","Hand up: 'My bad.' Play on.","Walk off the field.","Blame the keeper.","Own it fast. Then next play.","Your defender kicks it into your own goal."],
["s","Your pass gets stolen and they score.","Call for the ball on the next play.","Hide from every pass.","Yell at the ref.","Hiding helps nobody. Get open again."],
["s","A kid dribbles right past you.","Chase back. Stay with him.","Give up on the play.","Trip him.","Beat once? Recover. Never quit on a play."]
],
RESET:[
["b","Bases loaded. Your heart is pounding.","Step off. Big breath. Then go.","Rush the next pitch.","Hold your breath.","A slow breath slows your heart down."],
["b","You're still mad about the last pitch.","Breathe. Pick your target.","Throw the next one angry.","Glare at the batter.","Angry throws go wild."],
["k","Free throws. The gym is LOUD.","Same routine. Breathe. Shoot.","Shoot fast to get it over with.","Listen to the crowd.","A routine blocks out the noise."],
["s","Penalty kick. Everyone is watching.","Pick a spot. Breathe. Kick.","Change your mind mid-run.","Close your eyes and blast it.","Pick it. Trust it."],
["f","Fourth down. The huddle is nervous.","Slow breath. Calm voice.","Talk super fast.","Say 'don't mess up, guys!'","Calm leaders make calm teams."],
["b","After an error, your shoulders slump.","Chin up. Chest out.","Stare at your shoes.","Kick your glove.","Stand tall and you feel tall."],
["l","You feel your face getting hot. 😤","That's my signal. Breathe.","Explode!","Squeeze my fists tighter.","Hot face means it's reset time."],
["b","The batter fouls off six pitches in a row.","Reset. Win THIS pitch.","Get frustrated and lob one in.","Throw one at him.","Long battles go to the calm one."],
["k","The ref calls a foul. You didn't touch him!","Hands up. Breathe. Play on.","Argue with the ref.","Stomp your feet.","Arguing never changes the call."],
["f","The other team is talking trash.","Stay cool. Let my game talk.","Talk trash back, louder.","Shove him.","They want you rattled. Don't bite."]
],
YET:[
["b","You can't throw a changeup.","'I can't YET.' Keep practicing.","'I will never get it.'","'Changeups are dumb anyway.'","Every skill starts as 'not yet.'"],
["k","Left-hand layups feel impossible.","Do ten a day until they're easy.","Only use my right hand forever.","Say lefty layups don't matter.","Weak hand plus reps makes a strong hand."],
["s","Your weak foot is… weak.","Use it MORE in practice.","Hide it in every game.","Never touch the ball with it.","Pros train the hard stuff."],
["f","You can't throw a spiral yet.","Ask Coach for one tip. Rep it.","Quit playing quarterback.","Say the ball is too big.","One tip plus reps makes a spiral."],
["l","A new kid is way better than you.","Watch what he does. Learn it.","Decide that I stink.","Say he's just lucky.","Better players are free lessons."],
["b","You went 0 for 3 today.","Ask: what can I fix?","'I'm a bad hitter.'","Never swing again.","One game is not the whole story."],
["l","A drill is really hard for you.","Good. Hard means I'm growing.","Skip to the easy stuff.","Say the drill is stupid.","Easy doesn't make you better."],
["l","Last year you couldn't do it. Now you can!","My practice worked.","I just got lucky.","It was always easy.","You earned that. Reps did it.","",3],
["k","You only made 2 of 10 shots.","Tomorrow, try for 3.","'I'm the worst shooter ever.'","Blame the hoop.","Beat yesterday. That's the game."],
["s","You can only juggle the ball twice.","Know my best. Beat it by one.","Quit juggling.","Say juggling is useless.","Beat your own record by one."],
["b","A teammate throws harder than you.","Work on hitting my spots.","Stop pitching.","Throw until my arm hurts.","Smart pitchers beat hard throwers."],
["l","You try something new and mess it up.","First tries are supposed to be messy.","Never try new stuff again.","Hope nobody saw.","Everybody's first try is ugly."]
],
REPS:[
["b","Coach gives you three drills for the week.","Do a little every day.","Cram them all in the last night.","Skip them. I'm already good.","Small daily reps beat one big cram."],
["b","Your drills feel boring today.","Do them anyway. Boring is building.","Wait until I feel like it.","Do half and say I did them all.","Pros do the boring stuff every day."],
["b","Nobody is watching you do your drills.","Do every rep the right way.","Rush through them sloppy.","Count five reps as ten.","Real work shows up on game day."],
["b","You skipped your drills. Coach asks about them.","Tell the truth. Start today.","Say I did them.","Say the dog ate my glove.","Honesty first. Then get to work."],
["b","Lesson day. Your arm feels smooth!","My daily drills are working.","Lucky day, I guess.","Must be my new cleats.","That's not luck. That's reps.","",3],
["b","Friends want to play. Your drills take ten minutes.","Drills first. Then go play.","Skip drills this week.","Do them… someday.","Ten minutes. Then fun. Easy win."],
["b","Your arm feels sore after throwing.","Tell Coach or a parent. Rest it.","Keep throwing harder.","Hide it so I can pitch.","Rest is training too. Protect your arm."],
["k","You want to make more free throws.","Shoot twenty every day.","Wish really hard.","Only practice dunking.","Daily reps make shooters."],
["s","You want a better first touch.","Wall passes. Every day.","Wait until game day.","Buy fancier cleats.","The wall never misses a practice."],
["f","You want to play quarterback next season.","Throw every day. Learn the plays.","Tell everyone I'm the best.","Just hope Coach picks me.","Jobs are earned at practice."],
["l","Practice gets rained out.","Do my drills at home.","Play video games all day.","Complain about the rain.","Champions find a way to get reps."],
["b","You did your drills five days in a row.","Keep the streak alive!","Take two weeks off.","Tell Coach I'm done forever.","Streaks build legends."],
["l","A teammate asks how you got so much better.","'I do my drills every day.'","'I was just born good.'","'It's a secret.'","It's not magic. It's reps."],
["b","Coach says: 20 throws at a target.","Do 20. Focus on each one.","Do 100 sloppy ones.","Do 5 and quit.","Good reps beat junk reps."],
["l","It's the off-season. No games for months.","This is when I get better.","No games, no practice.","Forget my sport until spring.","Champions are built in the off-season."],
["b","Time to throw. Do you warm up first?","Every time. Protect my arm.","Only when Coach is looking.","Never. Warm-ups are for babies.","Pros warm up every single time.","",3]
],
COACH:[
["b","Coach walks out to the mound.","Eyes on Coach. Listen.","Look away and sulk.","Say 'I KNOW!'","Coach is out there to help you win."],
["b","Coach changes your grip. It feels weird.","Try it Coach's way. Give it time.","Secretly go back to my old way.","Say it'll never work.","New always feels weird at first."],
["b","Coach takes you out of the game.","Hand him the ball. Cheer the next guy.","Stomp to the dugout.","Throw my hat.","Even aces get pulled. Be a pro about it.","Coach takes your pitcher out of the game."],
["l","Coach corrects you in front of the team.","Nod. 'Yes, Coach.' Fix it.","Get embarrassed and stop trying.","Roll my eyes.","Coaches correct players they believe in."],
["k","Coach says to pass more.","Look for the open teammate.","Keep shooting every time.","Pass, then stop trying.","Coachable players get more minutes."],
["s","Coach puts you on defense. You love offense.","Be the best defender out there.","Pout until he moves me.","Play lazy on purpose.","Great players star in any role."],
["f","Coach calls a play you don't like.","Run it full speed.","Run my own play.","Jog it lazy.","Trust the call. Do your job."],
["l","You don't understand the drill.","Ask Coach to show me again.","Fake it and hope.","Sit down.","Asking questions is a pro move."],
["b","Coach says, 'Great job today!'","'Thanks, Coach!' Keep working.","'I know. I'm the best.'","Stop practicing. I made it.","Stay humble. Stay hungry."],
["l","Coach's new tip makes you worse at first.","Stick with it. It'll click.","Ditch it right away.","Tell Coach he's wrong.","Worse first. Then way better."],
["b","Coach bats you last today.","Be the toughest out in the lineup.","Sulk on the bench.","Swing lazy to show him.","Any spot in the order can win the game."],
["l","Two coaches give you different tips.","Ask which one to work on first.","Ignore both of them.","Get mad and quit.","Not sure? Ask. Coaches love that."],
["l","Practice is over. Coach is packing up.","'Thanks, Coach!' Help carry gear.","Run off without a word.","Leave my trash in the dugout.","Pros say thanks."],
["b","Coach wants strikes, not strikeouts.","Throw strikes. Let them hit it.","Try to strike out everybody.","Throw trick pitches.","Strikes plus defense wins games."]
],
TEAM:[
["b","Your shortstop makes an error behind you.","Tap my glove: 'I got you.'","Glare at him.","Throw my hands up.","Pick him up. He'll pick you up later."],
["k","Your teammate is wide open. You could shoot.","Pass! Open shots win.","Shoot it anyway.","Dribble around some more.","The open teammate is the best play."],
["l","A teammate makes a great play.","Be the first one to high-five.","Act like I didn't see it.","Say 'I could have done that.'","Great teammates love their teammates' wins."],
["l","You're on the bench this inning.","Be the loudest cheerer.","Sit and pout.","Play with the dirt.","Bench energy wins games."],
["s","You could shoot, or pass for a sure goal.","Pass. Team goal!","Shoot from way out.","Dribble into three defenders.","An assist is just as cool as a goal."],
["l","The new kid keeps dropping the ball.","Help him. Show him a tip.","Laugh at him.","Tell Coach to bench him.","Leaders make their teammates better."],
["f","Your teammate scores the winning touchdown.","Mob him! Celebrate together.","Wish it was me.","Say it only worked because of me.","Team wins feel best together."],
["b","Your buddy is in a hitting slump.","'You'll get it. Keep swinging.'","'Wow, you're bad now.'","Stay away from him.","Slumps end faster with good teammates."],
["l","You get the game ball.","Thank my teammates.","Say 'I did it all myself.'","Brag about it all week.","Nobody wins alone."],
["k","Your teammate keeps missing shots.","'Keep shooting. I trust you.'","'Stop shooting!'","Stop passing to him.","Trust makes shooters better."],
["l","A teammate is crying after the game.","Sit with him. 'We'll get them next time.'","Make fun of him.","Walk away.","Be there. That's a real teammate."],
["f","Your lineman blocks great. You get the glory.","Point at him: 'That was YOU!'","Take all the credit.","Ignore him.","Stars thank their blockers."],
["l","Your teammates start blaming each other.","'Hey. Next play. Together.'","Join in the blaming.","Blame the loudest kid.","Blame splits teams. Leaders glue them."],
["b","Your catcher blocks a wild pitch for you.","Point at him: 'Thanks!'","Act like nothing happened.","Tell him to catch better.","Catchers save pitchers. Say thanks."],
["s","Your keeper lets in an easy goal.","'Shake it off, keeper!'","'That was SO easy!'","Turn my back on him.","Keepers need you most right after a goal."],
["l","Partner drill. Your partner is still learning.","Help him get better.","Ask for a better partner.","Goof off instead.","Teaching makes YOU better too."]
],
CONTROL:[
["b","The ump calls your strike a ball.","Poker face. Throw it again.","Yell 'That was a strike!'","Give up on the corners.","You can't control the ump. Only your next pitch."],
["l","It's raining and the field is muddy.","Same mud for both teams. Play hard.","Complain the whole game.","Play soft.","Weather isn't your job. Effort is."],
["f","The other team is way bigger.","Play fast. Play smart.","Give up before kickoff.","Say it's not fair.","Control your effort, not their size."],
["k","The ref misses a foul on you.","Play on. Get the next stop.","Stop and argue.","Foul him back harder.","Refs miss calls. Champions move on."],
["l","A bad hop ruins your play.","Stuff happens. Next one.","Kick the dirt for five minutes.","Say the field is cursed.","Bad bounces aren't on you. Reset."],
["b","The other pitcher throws super fast.","Short swing. Battle.","Say he's too good.","Close my eyes and swing.","Control your plan, not his arm."],
["l","The other team's fans are loud.","Lock in on my job.","Yell back at them.","Watch them instead of the game.","Noise is just noise."],
["l","You didn't make the all-star team.","Work so they can't skip me next time.","Say the coaches are dumb.","Quit the sport.","You can't control the pick. Control the work."],
["s","The other team keeps fouling you.","Stay cool. Keep playing my game.","Foul them back.","Scream at the ref.","Lose your cool and they win."],
["l","What can you ALWAYS control?","My effort and my attitude.","The score.","The refs.","Effort and attitude. Always yours.","",3],
["b","Your team makes three errors behind you.","Keep throwing strikes.","Try to strike out everyone.","Give up.","Do your job. Trust your team."],
["l","The other coach is yelling at the ref.","Not my business. Play ball.","Yell too.","Laugh at him.","Stay in your lane. Lock in."]
],
CLASS:[
["l","You lose the championship. Time to shake hands.","Look them in the eye: 'Good game.'","Skip the line.","Slap their hands way too hard.","Class shows most after a loss."],
["l","You win 12 to 0.","'Good game.' No bragging.","'You guys are terrible!'","Dance in their faces.","Act like you've been there before."],
["b","You strike out their best hitter.","Walk off calm. Job done.","Scream 'SIT DOWN!'","Point and laugh.","Let your pitches do the talking."],
["k","You hit the game-winning shot!","Celebrate with MY team.","Taunt the other bench.","Yell 'You stink!' at them.","Celebrate with your team, not at theirs."],
["l","A player on the other team gets hurt.","Take a knee. Clap when he gets up.","Cheer.","Keep goofing around.","Respect comes before the score."],
["f","You score a touchdown.","Hand the ball to the ref.","Spike it at the defender.","Dance for two whole minutes.","Score. Smile. Ball to the ref."],
["l","The other team wins. They're celebrating.","Tip my cap. They earned it.","Say they cheated.","Refuse to look.","Respect good play. Even theirs."],
["s","You knock a kid down by accident.","Help him up.","Step over him.","Say 'get up, baby.'","Play hard. Play fair. Help him up."],
["l","After the game, the ump walks by.","'Thanks, Blue!'","'You were terrible!'","Ignore him.","No umps, no game. Say thanks."],
["l","You lost. A friend asks how it went.","'We lost. They played great.'","'The refs cheated.'","'My team is trash.'","No excuses. That takes strength."],
["l","The other team talks trash after they win.","'Good game.' Walk away.","Start a fight.","Talk trash right back.","You can't fix them. Stay classy."],
["l","You win. Your friend's team loses.","'Good game. You guys were tough.'","'Ha! Losers!'","Wave the trophy in his face.","Friends first. Always."],
["l","Trophy time. You got second place.","Clap for first. Head up.","Throw the medal away.","Cry that it's unfair.","Second place still took hard work."],
["l","You're losing big. The game is almost over.","Play hard to the last second.","Stop trying.","Start goofing off.","How you finish shows who you are."],
["k","A kid on the other team hits an amazing shot.","'Nice shot!' Then go get him back.","'Lucky!'","Pout about it.","Respect the game. Then compete."]
],
CLUTCH:[
["b","Last inning. Tie game. You're pitching. 🦋","'I want this. One pitch at a time.'","'Please don't hit it to me.'","'Don't walk him. Don't walk him.'","Nerves mean you're ready."],
["k","Coach draws up the last shot for YOU.","'Give me the ball.'","'Pick someone else!'","Hide behind a teammate.","Wanting the ball is what clutch means."],
["l","Butterflies in your stomach before the game.","'My body is getting ready.'","'Something is wrong with me.'","'I should stay home.'","Every pro gets butterflies."],
["s","Shootout. You're the last kicker.","Pick my spot. Trust it.","Think about missing.","Ask someone else to kick.","Think about the target, not 'what if.'"],
["f","Two seconds left. The ball is coming to you.","Eyes on the ball. Catch it first.","Think about my celebration.","Close my eyes.","Do the simple thing right."],
["b","Full count. Bases loaded.","My best pitch. Right at the glove.","Throw it as hard as I can.","Lob it in soft.","Trust your stuff. Hit your spot."],
["l","You made the last out. Your team loses.","It hurts. But one play isn't the whole game.","'I lost it for everybody.'","Quit the team.","Games are won and lost by lots of plays.","",1],
["l","Big game tomorrow. You can't stop thinking about it.","Pack my bag. Sleep. Trust my work.","Stay up all night worrying.","Practice until midnight.","You've done the reps. Now rest."],
["b","Two outs. Winning run on third. You're up.","See the ball. Hit the ball.","Swing as hard as I can.","Hope for a walk.","Simple thoughts win big moments."],
["k","You missed your last three shots. You're open again.","Shoot it. With confidence.","Pass up the open shot.","Shoot it scared.","The next shot doesn't know you missed."],
["l","Everyone is watching you.","Lock on my target. Just that.","Look at the crowd.","Wonder what they all think.","Small target. Quiet mind."],
["b","Your first time pitching in a real game!","Smile. Breathe. Play catch.","Try to be perfect.","Tell Coach I'm sick.","It's just catch with your catcher."]
],
VOICE:[
["l","You made two errors today.","'Bad game. Still a good player.'","'I'm the worst on the team.'","'I should quit.'","One game doesn't change who you are."],
["l","A voice in your head says, 'You stink.'","'Nope. I'm learning.'","'Yeah. I do stink.'","'Everybody else stinks more.'","You don't have to believe that voice.","",2],
["l","Your buddy says 'I stink' after a bad game.","'No way. One game. You're good.'","'Yeah, kind of.'","Say nothing.","Now say that to YOURSELF, too.","",2],
["l","Would you ever call a teammate a loser?","No. So I won't call ME that either.","No. But I can say it to me.","Maybe. If he deserves it.","Be your own best teammate.","",2],
["l","You're great at some things, not others.","Normal. Keep the good. Grow the rest.","If I'm not the best, I'm the worst.","Only do what I'm already good at.","Nobody is great at everything. Not even pros."],
["l","You did your best and still lost.","Proud of my effort. Learn. Go again.","'My best is garbage.'","'I'm never trying hard again.'","Full effort is always a win."],
["b","You pitched great but lost 1 to 0.","'I did my job well.'","'I'm a loser.'","'My team ruined it.'","You can play great and still lose."],
["l","A kid says you're bad at sports.","'I know my work. I'm good.'","Believe him.","Say something meaner back.","His words are not facts."],
["l","You keep comparing yourself to the best kid.","Compare me to ME last month.","Feel bad forever.","Hope he gets worse.","Race yourself. That's the real game."],
["l","You feel like crying after a tough loss.","It's okay to be sad. Then reset.","'Crying means I'm weak.'","Break something.","Even pros cry. Then they get back up."],
["l","You make a great play!","'My hard work is paying off.'","'Pure luck.'","'I'm better than everyone.'","Own your wins. You earned them.","",2],
["l","You mess up in front of everyone.","'Everybody messes up. Next one.'","'They all think I'm bad now.'","'I can never show my face again.'","They forgot already. You can too."]
],
EFFORT:[
["b","You hit a weak grounder.","Sprint to first. Every time.","Jog. It's an out anyway.","Stand and watch it.","Hustle turns outs into hits."],
["k","There's a loose ball on the floor.","Dive on it!","Let someone else get it.","Watch it roll away.","Floor burns win games."],
["s","You're tired. They have a breakaway.","Sprint back anyway.","Walk. Somebody else has it.","Sit down.","Tired is when legends work."],
["f","The play goes to the other side of the field.","Chase it. You never know.","Watch from far away.","Fix my flags.","Hustle plays win games."],
["b","You're in the outfield. Grounder to third.","Run to back up the throw.","Watch the clouds.","Sit in the grass.","Backing up saves runs."],
["l","You're losing by a lot.","Play just as hard.","Stop running.","Start joking around.","Effort doesn't check the score."],
["l","Last sprint of practice. Your legs are burning.","Finish through the line.","Slow down early.","Cut the corner.","Finish strong. Always."],
["l","Coach isn't looking.","Same effort as always.","Take it easy.","Skip the drill.","The real ones work when nobody's watching."]
],
GAMER:[
["g","You throw a pick-six in video game football.","'Next drive.' Keep playing.","Rage quit.","Throw the controller.","A rage quit is an automatic loss."],
["g","The other player scores on a lucky bounce.","Lucky happens. Go get it back.","'This game CHEATS!'","Turn off the console.","Luck evens out. Skill stays."],
["g","You're down 21 at halftime.","One score at a time.","Quit. It's over.","Throw deep every single play.","Comebacks are the best wins."],
["g","The game lags and you miss a tackle.","Annoying. Breathe. Play on.","Smash the controller.","Scream at the TV.","You can't control lag. Control you."],
["g","You lose three games in a row.","Take a break. Come back fresh.","Play angry until bedtime.","Say the game is trash.","Mad players keep losing. Reset first."],
["g","You beat your friend 42 to 0.","'GG! Want a rematch?'","'You are SO bad!'","Victory dance in his face.","Good winners get more rematches.","",1],
["g","Your friend beats you. Again.","'GG. How'd you do that play?'","'You cheated!'","Unplug his controller.","Playing good players makes you better."],
["g","Your hands are squeezing the controller. 😤","Pause. Breathe. Shake them out.","Squeeze harder.","Mash every button.","Tight hands make bad plays."],
["g","Interception! It feels so unfair.","Watch the replay. What did I miss?","'This game hates me.'","Quit to the menu.","Replays teach. Excuses don't."],
["g","You find a glitch that lets you cheat.","Skip it. Win for real.","Use it every play.","Use it only on my friends.","Cheap wins don't count.","",1],
["g","The other player quits when you're winning.","Take the W. Never do that to anyone.","Send a mean message.","Quit on the next guy.","Finishing games is respect.","",1],
["g","A harder level keeps beating you.","Good. Harder means I'm getting better.","Go back to easy mode forever.","Say the level is broken.","Easy mode never made a champion."],
["g","Your buddy is brand new at the game.","Teach him. Go a little easy.","Destroy him 99 to 0.","Laugh at his mistakes.","Good gamers help new gamers.","",1],
["g","You miss a wide-open shot in the game.","'Whoops. Next possession.'","Blame the controller.","Restart the whole game.","No restarts. Play on."],
["g","Overtime. Your thumbs feel shaky.","Breathe. Run my best play.","Panic and mash buttons.","Hand the controller to someone else.","Calm thumbs win overtime."],
["g","You lose on the very last play. So close!","'GG. That was a great game.'","Rage quit before it ends.","Say it didn't count.","Close games are the fun ones."]
]
};
const SEEDS=[];
for(const c in RAW) RAW[c].forEach((r,i)=>SEEDS.push({id:c+i,c,s:r[0],q:r[1],a:r[2],w:[r[3],r[4]],y:r[5],t:r[6]||"",o:r[7]||0}));
