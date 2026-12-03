/* ================= CONTENT 1: skills, voices, situations ================= */
const SPE={s:"⚽",k:"🏀",t:"🎾",p:"🏓",l:"🌟"};
const SPN={s:"Soccer",k:"Basketball",t:"Tennis",p:"Pickleball"};
const CON={
 NEXT:{n:"Next play",e:"⏭️"},RESET:{n:"The reset",e:"🌬️"},OWN:{n:"Own it",e:"🙋"},CONTROL:{n:"Control",e:"🎛️"},
 REPS:{n:"The work",e:"🐍"},COACH:{n:"Coachable",e:"👂"},TEAM:{n:"Teammate",e:"🤝"},CLASS:{n:"Class",e:"🏅"},
 RIVAL:{n:"Someone better",e:"👀"},CLUTCH:{n:"Clutch",e:"🦋"},KIND:{n:"Character",e:"💛"},IQ:{n:"Sports IQ",e:"🧠"}
};
/* what a legend tells herself (right answers for "what do you tell yourself?") */
const TALK={
 NEXT:["My bad. Next play.","That one's gone. Next ball.","Shake it off. Lock in.","The next one is mine."],
 RESET:["Breathe. Slow it down.","Deep breath. I'm good.","Slow is smooth."],
 OWN:["That one's on me. Fix it.","My bad. I've got the next one.","No excuses. What can I fix?","I missed it. I'll get it back."],
 CONTROL:["Control what I can.","My effort. My attitude.","Not mine to fix. Play on.","Refs miss calls. Play on."],
 RIVAL:["Good player. I can learn that.","Their win doesn't take mine away.","I race myself.","Good for them. Back to work."],
 CLUTCH:["One play at a time.","Nerves mean I'm ready.","I've done the work.","I want the ball."]
};
/* the blamer's voice (wrong answers) */
const HECK={
 NEXT:["I always mess up.","Now I HAVE to be perfect.","That ruined the whole game.","Everyone saw that."],
 RESET:["Go faster! Hurry!","I can't calm down.","Just get mad.","Hold my breath."],
 OWN:["It's her fault.","The ball was flat.","The sun was in my eyes.","Nobody told me!","My gear is junk."],
 CONTROL:["It's not fair!","The ref hates us.","They cheated.","Nothing I can do. Give up."],
 RIVAL:["They're better. Why even try?","They just got lucky.","I should quit.","Coach likes them more."],
 CLUTCH:["Don't mess up. Don't mess up.","I hope it's not me.","What if I blow it?","Give it to someone else."]
};
/* generic good moves, used as the second legend option in spot-the-weak-move */
const GOODACT={
 NEXT:["Shake it off. Next play.","Deep breath. Lock back in."],RESET:["Slow breath. Reset.","Chin up. Routine time."],
 OWN:["Say 'my bad.' Then fix it.","Tell the truth."],CONTROL:["Lock in on my effort.","Let it go. Play on."],
 REPS:["Do a few reps every day.","Do it the right way."],COACH:["Listen. Then try it.","Say 'Got it, Coach.'"],
 TEAM:["Pick up my teammate.","Cheer for my team."],CLASS:["Say 'good game.'","Keep my head up."],
 RIVAL:["Clap for them. Keep working.","Learn from the best."],CLUTCH:["Breathe. One play at a time.","Trust my practice."],
 KIND:["Be kind. It's free.","Do the right thing."]
};
const TMGOOD=["'I got you. Next one.'","'Shake it off. You're good.'","'We need you. Next play.'","'Happens to everybody. Let's go.'","'Forget it. We've got this.'"];
const TMBAD=["'Nice one. Thanks a lot.'","'Ugh! Come ON!'","'You just lost us the game.'","'Why are you even playing?'"];
const TMBAD2=["Say nothing. Roll my eyes. 🙄","Turn my back on her.","Sigh really loud.","Tell Coach it was her fault."];
const SELFOK={NEXT:1,RESET:1,OWN:1,CONTROL:1,RIVAL:1,CLUTCH:1};

/* [sport, situation, legend move, weak move 1, weak move 2, why, teammate version, flags(1=no self-talk frame, 2=no weak-move frame)] */
const RAW={
NEXT:[
["s","You miss a wide-open goal. Oof.","Sprint back. Win the ball.","Stand there holding my head.","Yell at the grass.","The next play starts right now.","Your striker misses a wide-open goal."],
["s","You pass it right to the other team.","Chase it down. Then next play.","Stop and look at Coach.","Say she ran the wrong way.","Bad pass? Go win it back.","Your teammate passes it right to the other team."],
["s","They score off your mistake.","Grab the ball. Kickoff. Let's go.","Cry in the middle of the field.","Blame my keeper.","One goal is one goal. Answer back.","Your defender's mistake gives up a goal."],
["s","Your penalty kick hits the post.","Head up. The next chance is coming.","Never take a penalty again.","Kick the post.","Messi has missed big penalties too."],
["k","You shoot an airball. The gym goes 'ooooh.'","Sprint back on defense.","Never shoot again.","Pretend my shoe is untied.","Shooters keep shooting.","Your teammate shoots an airball."],
["k","You dribble it off your own foot.","Hustle back. Get a stop.","Slam the ball down.","Stare at the floor all game.","Turnovers happen. Defense fixes them.","Your point guard dribbles it off her foot."],
["k","You miss two free throws in a row.","Get back. Lock in on defense.","Hang my head.","Say the ball is too slippery.","Even pros miss two sometimes."],
["k","You get your shot blocked. Hard.","Good. Go right back at her.","Stop shooting.","Shove her next time.","Kobe got blocked. Kobe kept shooting."],
["t","You double-fault. Her point.","Bounce the ball. Next serve.","Smack my racket on the court.","Say the sun was in my eyes.","New point. Same smooth serve."],
["t","You smash an easy one into the net.","Fix my strings. Next point.","Scream at the net.","Stop going for my shots.","The next point is brand new."],
["t","You lose the first set 6 to 1.","New set. First point. Go.","Pack up in my head.","Tell everyone I feel sick.","Matches turn around one point at a time."],
["p","You hit your serve into the net.","Paddle up. Next rally.","Blame the wind.","Say 'I'm terrible at this.'","One serve. Let it go."],
["p","You pop it up and they smash it.","'My bad, partner.' Next point.","Glare at my partner.","Stop dinking forever.","Pop-ups happen. Reset and go.","Your partner pops it up and they smash it."],
["l","You forget your line in the school play.","Breathe. Jump to the next line.","Run off the stage.","Blame the kid next to me.","The show goes on. So do you."]
],
RESET:[
["s","Tie game. Your heart is pounding.","One slow breath. Then play.","Kick it as hard as I can.","Hide from the ball.","Slow breath, sharp feet."],
["s","Corner kick. Your legs feel shaky.","Breathe out. Pick my spot.","Just boot it anywhere.","Ask someone else to take it.","Shaky legs are normal. Breathe."],
["k","You're at the line. The gym is loud.","Same routine. Breathe. Shoot.","Rush it to get it over with.","Listen to the crowd.","Routines beat noise."],
["k","You got fouled hard. You're mad.","Breathe. Make them pay at the line.","Shove her back.","Yell at the ref.","Calm players make free throws."],
["t","You're down match point.","Slow breath. Play this ball.","Swing wild and hope.","Think about the car ride home.","One breath. One ball."],
["t","You lost three points in a row.","Go to my towel. Breathe. Reset.","Hit harder and harder.","Rush the next serve.","Slow down to speed up."],
["p","The rally gets fast and wild.","Soft hands. Reset it to the kitchen.","Swing at everything.","Close my eyes and whack it.","The calm player wins the fast rally."],
["p","You feel rushed at the kitchen line.","Breathe. Paddle up. Watch the ball.","Back up to the baseline.","Hit it as hard as I can.","Ready and calm beats fast and wild."],
["l","You feel your face getting hot. 😤","That's my signal. Breathe.","Explode!","Squeeze my fists tighter.","Hot face means it's reset time."],
["l","Big test. Your mind goes blank.","Pencil down. One slow breath.","Guess on everything fast.","Ask to go home.","A breath brings your brain back."]
],
OWN:[
["s","You lost your mark. She scores.","'My mark. My bad. I've got her now.'","'Nobody told me who to guard!'","Point at the keeper.","Own it fast. Fix it faster."],
["s","Coach asks, 'Who lost the ball there?'","'Me, Coach. I'll win it back.'","Look at the ground.","Point at a teammate.","Owning it earns Coach's trust."],
["s","You were late for warm-ups.","'Sorry, Coach. It won't happen again.'","'My mom drove slow.'","Sneak in and say nothing.","No excuses. Just be early next time."],
["s","You were offside. The goal doesn't count.","Clap once. 'My bad. Next one counts.'","Scream that the ref is blind.","Say the pass came too late.","You can time the next run better."],
["k","Your pass sails out of bounds.","Tap my chest. 'My bad.'","Glare at my teammate.","'She should've been there.'","Pros tap their chest. Then they play on.","Your teammate throws a pass out of bounds."],
["k","You forgot the play Coach called.","'I forgot it. Can you show me again?'","Pretend I knew it.","Say Coach never told me.","Owning it is how you learn it."],
["k","You fouled her. You know you did.","Hand up. 'That's mine.'","'I didn't even touch her!'","Roll my eyes at the ref.","Hand up. Head up. Play on."],
["t","You lost. Dad asks what happened.","'She played well. I need a better serve.'","'She got lucky.'","'The court was bad.'","No excuses. Find what to fix."],
["t","You called her ball out. It was in.","'Sorry, that was in. Your point.'","Stay quiet. Free point.","Say I couldn't see it.","Honest calls make real champions.","",1],
["t","You skipped serve practice all week. It shows.","'That's on me. Serves tomorrow.'","'My racket is junk.'","'It's too windy today.'","The fix is in your hands."],
["p","You took your partner's ball and missed it.","'My fault. That was yours.'","'You were too slow.'","Say nothing. Act mad.","Good partners own their misses."],
["p","You stepped in the kitchen on a volley.","'Yep, I was in. Your point.'","'No I wasn't!'","Argue until they give up.","Call your own faults. Legends do.","",1],
["l","You left your homework at home.","Tell the teacher the truth.","Say the dog ate it.","Blame my little brother.","The truth is faster. And it works."],
["l","You broke a cup at home.","'I broke it. I'm sorry. I'll clean it up.'","Hide the pieces.","Say it was already cracked.","Owning it makes it small."],
["l","You snapped at a friend. Now she's sad.","'I'm sorry. That wasn't okay.'","'You started it.'","Wait for her to say sorry first.","A real sorry has no 'but' in it."],
["l","You got a bad grade on the quiz.","'I didn't study enough. I'll fix that.'","'The teacher hates me.'","'That quiz was unfair.'","Own it. Then you can change it."]
],
CONTROL:[
["s","The ref misses an obvious handball.","Play on. Win the next ball.","Yell 'Are you blind?'","Stop playing and point.","Refs miss calls. Players play."],
["s","It's pouring rain at your game.","Same rain for both teams. Play.","Complain the whole time.","Stand still to stay dry.","You can't pick the weather. Pick your effort."],
["s","The other team plays rough.","Stay cool. Play smart. Play hard.","Kick someone back.","Quit trying.","Their game is theirs. Yours is yours."],
["s","Coach moves you to a spot you don't like.","Learn it. Play it all out.","Play lazy so Coach moves me back.","Complain to my teammates.","Great players can play anywhere."],
["k","The ref calls a foul. You didn't touch her.","Hand up. Run back. Play on.","Stomp my feet.","Argue until I get a technical.","Arguing never changes the call."],
["k","The other team's fans are loud.","Tune in to my team.","Yell back at them.","Get rattled and rush.","Their noise is not your job."],
["k","Coach takes you out of the game.","Cheer loud. Stay ready.","Pout at the end of the bench.","Tell my friend Coach is unfair.","You control how you sit, too."],
["t","Her shot hits the net and dribbles over.","'Nice one.' Next point.","'That's SO not fair!'","Throw my racket.","Luck evens out. Attitude doesn't."],
["t","She makes a bad line call against you.","'Are you sure?' Then play on.","Scream at her.","Make bad calls right back.","You control your calls. Not hers."],
["t","It's super windy on the court.","Aim bigger. Move my feet more.","Complain after every point.","Decide I can't win today.","Wind is the same on both sides."],
["p","Your partner keeps missing easy shots.","Encourage her. Play my part well.","Sigh every time.","Take all her shots.","You control your side and your words."],
["l","What can you ALWAYS control?","My effort and my attitude.","The score.","The refs.","Effort and attitude. Always yours.","",3],
["l","Your brother gets the last slice of pizza.","Shrug. It's pizza.","'It's not FAIR!'","Grab it off his plate.","Not everything is even. You'll be okay."],
["l","Your friend gets the solo. You don't.","Clap for her. Keep practicing.","Say the teacher has favorites.","Quit choir.","You can't control the pick. Just your work."]
],
REPS:[
["k","Kobe got to the gym before sunrise. Why?","To get extra work in.","He couldn't sleep.","To show off.","Extra reps were his secret.","",3],
["k","Your left hand is weak.","Dribble lefty every day.","Just use my right hand.","Hope nobody notices.","Work on what's weak. That's Mamba."],
["k","Nobody is watching you practice.","Go just as hard.","Take it easy.","Stop early.","Legends are built when nobody's watching."],
["k","You make five shots in a row at practice.","Keep going. Same form.","Stop. I've got it now.","Start taking silly shots.","Good. Now make it automatic."],
["s","You want a better weak foot.","Ten minutes on it every day.","Only use it in games.","Never use it.","Small reps every day add up."],
["s","Practice is over. You have ten extra minutes.","Take 20 more shots.","Sit and scroll.","Be the first one to leave.","Extra shots are free goals later."],
["s","The drill is boring. Same pass, over and over.","Make every pass perfect.","Go half speed.","Goof around.","Boring reps build amazing players."],
["t","Your serve is your worst shot.","Hit a basket of serves every day.","Skip serving practice.","Say serves don't matter.","Your weak spot is just reps away."],
["t","You already won your match today.","Still do my practice plan.","Skip practice. I'm good.","Tell everyone how great I am.","Winners keep working."],
["p","You want softer dinks.","Dink to a target every day.","Just smash everything.","Wait until I'm older.","Soft hands come from reps."],
["l","It's the off-season. No games for months.","This is when I get better.","No games, no practice.","Forget my sport until spring.","Champions are built in the off-season."],
["l","Practice gets rained out.","Find a wall. Get my touches.","Watch TV all day.","Complain about the rain.","Champions find a way to get reps."],
["l","A teammate asks how you got so much better.","'I practice a little every day.'","'I was just born good.'","'It's a secret.'","It's not magic. It's reps."],
["l","You watch your game video. You spot 3 mistakes.","Great. Three things to work on.","Delete the video.","Say the camera angle was bad.","Kobe watched film to find his mistakes."]
],
COACH:[
["l","Coach corrects you in front of the team.","Nod. 'Got it, Coach.' Fix it.","Get embarrassed and stop trying.","Roll my eyes.","Coaches correct players they believe in."],
["l","Coach's new tip makes you worse at first.","Stick with it. It'll click.","Ditch it right away.","Tell Coach it doesn't work.","Worse first. Then way better."],
["l","You don't understand the drill.","Ask Coach to show me again.","Fake it and hope.","Sit down.","Asking questions is a legend move."],
["l","Two coaches give you different tips.","Ask which one to work on first.","Ignore both of them.","Get mad and quit.","Not sure? Ask. Coaches love that."],
["l","Mom says you looked mad out there.","'You're right. I'll work on it.'","'No I didn't!'","'It was the ref's fault.'","Feedback is a gift, not an attack."],
["s","Coach says, 'Pass sooner.' You think you're fine.","Try it Coach's way all game.","Keep doing it my way.","Say 'I WAS passing.'","Try it first. Then you'll know."],
["s","Coach starts someone else in your spot.","Ask Coach, 'What can I work on?'","Tell everyone it's unfair.","Stop trying at practice.","That question wins your spot back."],
["k","Coach yells, 'Box out!' at you.","'Yes, Coach.' Box out next time.","Yell back, 'I DID!'","Blame the girl next to me.","Hear the message, not the volume."],
["k","Your job today: defense only.","Be the best defender out there.","Shoot anyway.","Play lazy. It's boring.","Nail your role. Bigger ones come."],
["t","Coach changes your grip. It feels weird.","Use it for two weeks. Trust it.","Switch back when Coach looks away.","Say my old grip was fine.","Weird means new. New means better."],
["t","After a loss, Coach wants to talk about it.","Listen. Ask what to fix.","'It wasn't my fault.'","Put my headphones in.","Losses are lessons if you listen."],
["p","A grown-up shows you a better way to serve.","'Thanks! Let me try that.'","'I know how to serve.'","Ignore it.","Free tips are gifts. Say thanks."]
],
TEAM:[
["s","You could shoot. Your teammate has a better shot.","Pass it. Her goal is our goal.","Shoot anyway. I want the goal.","Dribble until I lose it.","Messi loves an assist as much as a goal."],
["s","Your teammate scores the winning goal.","Sprint over and hug her.","Walk away. It should've been me.","Tell her she got lucky.","Her goal is on your scoreboard too."],
["s","A new girl joins the team. She's shy.","Say hi. Pass to her in warm-ups.","Ignore her.","Whisper about her with my friends.","Great teams start with one hello."],
["s","Your teammate's mistake costs you the game.","'We win together. We lose together.'","'Thanks a lot.'","Tell everyone it was her fault.","Nobody loses a game alone.","Your teammate's mistake costs the team the game."],
["s","After the game, the gear needs picking up.","Grab a bag. Help carry.","Leave it for someone else.","Hide in the car.","Captains carry the bags."],
["k","You're on the bench. Your team is on a run.","Stand up. Be the loudest one.","Sit and pout.","Play with my shoelaces.","The bench can win games too."],
["k","You're wide open. She doesn't pass to you.","Keep cutting. Stay ready.","Yell 'PASS IT!' at her.","Stop running the play.","Stay ready. The ball finds movers."],
["k","Fast break. Your teammate is ahead of you.","Pass ahead. Easy layup for her.","Keep it. My points.","Slow down and wait.","The pass is faster than you are."],
["k","Your teammate hasn't scored all game.","Set her up for an easy one.","Tell her to stop shooting.","Freeze her out.","Legends make teammates better."],
["t","Doubles. Your partner double-faults.","'No worries. We've got this point.'","Sigh and look away.","'Just get it IN.'","Partners play better when you're kind.","Your doubles partner double-faults."],
["p","Your partner is nervous. First tournament.","'I've got you. Let's have fun.'","'Don't mess this up.'","Take every ball myself.","Calm partners make calm teams."],
["p","You and your partner win a great point.","Paddle tap! 'Great shot!'","Say 'That was all me.'","Act like it was nothing.","Celebrate her shots like your own."],
["l","Group project. One kid isn't helping.","Ask her, 'Which part do you want?'","Do it all and complain.","Tell on her right away.","Good teammates pull people in."],
["l","Your team wins. Someone asks you why.","'My teammates were amazing.'","'I scored the most.'","'I carried them.'","Messi always points to his team."]
],
CLASS:[
["s","You win 7 to 0.","Shake hands. 'Good game.'","Sing 'We are the champions' at them.","Laugh at their keeper.","Win like you've done it before."],
["s","You score. Their keeper is crying.","Jog back. No big dance.","Dance in front of her.","Point at the scoreboard.","Celebrate with your team. Not at theirs."],
["s","You lose the championship game.","Shake every hand. Head up.","Skip the handshake line.","Throw my medal.","How you lose shows who you are."],
["s","They beat you. Their fans go wild.","Clap for them. Then go get better.","Say they got lucky.","Stomp to the car.","Tip your cap. Then get to work."],
["k","You hit the game-winner!","Hug my team. Shake their hands.","Yell 'In your FACE!'","Tell the other team they stink.","Big shot. Bigger class."],
["k","You scored 20. Your friend scored 2.","'You played great defense today.'","'I got 20. What'd you get?'","Tell everyone my points.","Lift her up. She'll remember it."],
["k","You lose by one at the buzzer.","'Good game.' And mean it.","'The refs gave it to them.'","Cry and blame my team.","Tip your cap. Then get back to work."],
["t","You beat your friend 6-0, 6-0.","'Good match. Want to hit sometime?'","'That was SO easy.'","Post the score for everyone.","Be the winner people want to play again."],
["t","You win the whole tournament.","Thank her and the people who helped.","Hold up the trophy and brag.","Say it was easy.","Champions say thank you first."],
["t","You lose to a girl you always beat.","'You played great today.'","'I wasn't even trying.'","Say I was hurt.","Give her the win. She earned it."],
["t","You lose. She's waiting at the net.","Look her in the eye. Shake hands.","Walk off the other way.","Give a limp, grumpy hand.","The handshake is part of the match."],
["p","You win a point on a lucky net ball.","Hand up. 'Sorry, lucky one.'","'I meant to do that!'","Laugh at them.","A quick 'sorry' is good paddle manners."],
["p","You lose 11 to 9. So close!","Paddle tap. 'Great game!'","Stomp off the court.","Say they got all the luck.","Close games are the fun ones."],
["l","You get the best grade in the class.","Smile. Keep it to myself.","Wave it in everyone's face.","Ask everyone what THEY got.","Quiet wins are still wins."],
["l","Your little brother beats you at a board game.","'Good game, buddy. Again?'","Flip the board.","Say he cheated.","Being a good loser is a superpower."],
["l","Your friend wins the award you wanted.","'Congrats! You earned it.'","Say it should've been me.","Stop talking to her.","Clapping for others takes real strength."]
],
RIVAL:[
["l","A new girl is way better than you.","Watch what she does. Learn it.","Decide that I stink.","Say she's just lucky.","Better players are free lessons."],
["l","Your little brother beats you at something.","'Nice! Show me how you did that.'","Say it doesn't count.","Tease him until he cries.","Great siblings cheer the loudest."],
["l","Someone else gets picked first.","Smile. Play hard for my team.","Sulk.","Say the captain is dumb.","Picked first or last, play the same."],
["l","Your friend is better at math than you.","Ask her to show me her trick.","Say math is stupid.","Copy her paper.","Smart friends make you smarter."],
["l","You used to be the best. Others caught up.","Time to work again. Let's go.","Remind everyone I was first.","Stop trying. It's over.","Staying good takes more work than getting good."],
["s","A teammate is faster than you now.","Race her at practice. Every day.","Stop racing her.","Say running is dumb.","Chasing her makes you faster."],
["s","You're not the top scorer anymore.","Find other ways to help us win.","Shoot every time to catch up.","Be mad at her.","Assists, defense, hustle. They all count."],
["s","You make the B team, not the A team.","Be the hardest worker on the B team.","Say the coach picked wrong.","Quit soccer.","Jordan missed varsity once. He got to work."],
["k","A younger girl takes your starting spot.","Push her in practice. Push me too.","Be mean to her.","Tell everyone she's not that good.","Competition makes you both better."],
["k","Your best friend makes all-stars. You don't.","Hug her. Ask Coach what to work on.","Stop being her friend.","Say all-stars is dumb anyway.","Her win is not your loss."],
["k","Their star scores on you all game.","Learn her moves. Guard her again.","Ask to guard someone easier.","Say she travels every time.","Guarding the best makes you better."],
["t","She beats you every single time.","Ask to practice with her.","Avoid playing her.","Say she only wins because she's tall.","Play up. That's how you level up."],
["t","You drop from number 1 to number 3 on the ladder.","Good. Something to chase.","Say the ladder is wrong.","Stop playing ladder matches.","Being chased is hard. Chasing is fun."],
["p","A kid half your size beats you.","'Wow. How do you hit that drop shot?'","Say I let her win.","Never play her again.","Anyone can teach you something."]
],
CLUTCH:[
["s","Penalty kick to win it. Coach looks at you.","'I want it.' Pick a corner.","Hide behind a teammate.","Say my leg hurts.","Legends want the ball."],
["s","Tie game. One minute left.","Play the next ball. Just that one.","Panic and boot it away.","Hope it doesn't come to me.","One play at a time wins games."],
["s","You're the smallest player on the field.","Use my speed and my brain.","Stay away from the ball.","Say I can't play with big kids.","Messi was the smallest kid, too."],
["k","Two free throws. Down by one. No time left.","My routine. Breathe. Shoot.","Rush them.","Think about missing.","Same routine as practice. Always."],
["k","Last shot. You're open.","Catch. Shoot. No fear.","Pass it away fast.","Freeze.","Kobe missed game-winners. He kept taking them."],
["t","Tiebreaker. Every point is huge.","Play my game. One ball at a time.","Just push it in and pray.","Look at the crowd.","Trust the shots you practiced."],
["t","You're serving for the match. Shaky hands.","Bounce. Breathe. Hit my serve.","Tap it in super soft.","Rush so it's over.","Nerves mean it matters. Breathe."],
["p","10 to 10. Next point wins.","Paddle up. Play it smart.","Go for a crazy winner.","Let my partner take everything.","Calm and simple wins close ones."],
["l","Butterflies before the big game.","'Good. I'm ready.'","'Something's wrong with me.'","Tell Coach I'm sick.","Butterflies mean your body is ready."],
["l","You have to give a speech to the whole school.","Breathe. Start with my first line.","Fake a stomachache.","Read it super fast.","Brave isn't no fear. It's going anyway."],
["l","You missed the last shot. Your team lost.","It hurts. But one play isn't the whole game.","'I lost it for everybody.'","Quit the team.","Games are won and lost by lots of plays.","",1]
],
KIND:[
["l","A kid is sitting alone at lunch.","'Want to sit with us?'","Pretend I don't see her.","Laugh about it with my friends.","One invite can change a whole day."],
["l","Your friends are making fun of a girl's shoes.","'Hey, not cool. Let's go.'","Laugh along.","Add a joke of my own.","Legends stand up for people."],
["l","Your little brother wants to join you and your friends.","'Sure. You're on my team.'","'Go away!'","Let him play, then be mean.","Being a great sibling counts too."],
["l","The ref is a teenager. She looks nervous.","Say 'Thanks, ref' after the game.","Groan at every call.","Laugh when she messes up.","Refs are people. Thank them."],
["l","You find 20 dollars on the gym floor.","Turn it in at the front desk.","Keep it. Finders keepers.","Buy candy fast.","Who you are when no one's looking is you."],
["l","Mom drove you to three practices this week.","'Thanks for driving me, Mom.'","Complain about the music.","Slam the car door.","Say thank you to your ride."],
["l","A girl on the other team gets hurt.","Take a knee. Clap when she's up.","Keep playing.","Cheer because she's out.","Opponents aren't enemies."],
["l","Your teammate forgot her water bottle.","Share mine. No big deal.","Drink in front of her.","Tell her that's her problem.","Small kind things make great teams."],
["l","A younger kid asks for help with her shot.","Show her. Cheer when she gets it.","'I'm busy.'","Laugh at her form.","Someone helped you once, too."],
["l","You hear a rumor about a teammate.","Don't pass it on.","Tell three people.","Add to it.","Rumors stop with you."],
["l","Your friend tells you a secret.","Keep it.","Tell just one person.","Text it to the group.","Trust is easy to break and hard to fix."],
["l","The cashier gives you too much change.","Give it back.","Keep it. Her mistake.","Run.","Honest when it's easy. Honest when it's hard."],
["l","Grandma comes to watch your game.","Run over and hug her after.","Ignore her. I'm with my friends.","Complain to her that we lost.","The people who show up matter most."],
["l","A beginner gets put in your drill group.","Partner up with her.","Groan out loud.","Pick anyone else.","Everybody started somewhere."],
["s","You knock a girl down by accident.","Stop. Help her up.","Keep running.","Say she flopped.","Helping her up costs you nothing."]
]
};
const SEEDS=[];
for(const c in RAW) RAW[c].forEach((r,i)=>SEEDS.push({id:c+i,c,s:r[0],q:r[1],a:r[2],w:[r[3],r[4]],y:r[5],t:r[6]||"",o:r[7]||0}));
