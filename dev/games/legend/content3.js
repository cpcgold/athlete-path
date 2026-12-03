/* ================= CONTENT 3: legends, bosses, pro secrets, the path, rewards ================= */
/* [id, name, sport, rarity, tagline, the struggle, the comeback, pro secret, trivia question] */
const CARDS=[
["messi","Lionel Messi","s","L","La Pulga","The smallest kid on every team. Lost four big finals with his country.","Never stopped. Won the World Cup.","Small is fine. Quitting is not.","Who lost four finals with his country, then won the World Cup?"],
["marta","Marta","s","E","The Queen","In her town in Brazil, people said soccer was not for girls.","Played with the boys anyway. Named world's best player six times.","Play anyway.","Which Brazilian star was named world's best player six times?"],
["hamm","Mia Hamm","s","E","Team First","A shy kid who joined the U.S. team at just 15.","Won 2 World Cups and 2 Olympic golds. Always gave her team the credit.","Share the credit.","Who joined the U.S. team at 15 and always shared the credit?"],
["ronaldo","Cristiano Ronaldo","s","E","CR7","Left home at 12 to train. Kids teased how he talked. He cried for home.","Stayed late after every practice. Named world's best five times.","Stay late.","Who left home at 12 and stayed late after every practice?"],
["wambach","Abby Wambach","s","R","Lead From Anywhere","A famous goal scorer. In her last World Cup, she moved to the bench.","She cheered the loudest. Her team won it all.","Lead from the bench.","Which star cheered from the bench as her team won the World Cup?"],
["morgan","Alex Morgan","s","R","Late Start","Didn't join a club team until age 14.","Worked to catch up. Won 2 World Cups.","It's never too late.","Who started club soccer at 14 and won 2 World Cups?"],
["lloyd","Carli Lloyd","s","R","Hat Trick Hero","Got cut from a national youth team. Almost quit.","Trained harder. Scored 3 goals in a World Cup final.","Turn 'cut' into fuel.","Who almost quit, then scored a hat trick in a World Cup final?"],
["rapinoe","Megan Rapinoe","s","R","Comeback Kid","Hurt her knee badly two years in a row in college.","Came back both times. Won 2 World Cups.","Rehab is reps.","Who came back from two knee injuries to win 2 World Cups?"],
["dunn","Crystal Dunn","s","R","Last One Cut","She was the last player cut from the World Cup team.","Led her league in goals that year. Won the next World Cup.","Let your game answer.","Who was the last player cut, then won the next World Cup?"],
["sinclair","Christine Sinclair","s","C","Captain Canada","Her team finished dead last at the World Cup.","She kept leading. Ten years later: Olympic gold.","Keep leading.","Which captain went from last place to Olympic gold?"],
["kerr","Sam Kerr","s","C","New Sport","Had to switch sports at 12. Soccer felt brand new and hard.","Learned fast. Became Australia's all-time top scorer.","Starting over is okay.","Who switched to soccer at 12 and became Australia's top scorer?"],
["kane","Harry Kane","s","C","Never Stopped Scoring","A big club's youth team cut him when he was a kid.","Kept scoring everywhere. England's all-time top scorer.","Cut? Keep scoring.","Who was cut as a kid and became England's all-time top scorer?"],
["modric","Luka Modrić","s","C","Small but Mighty","Coaches said he was too small and too weak.","Won the award for best player in the world.","Skill beats size.","Who was called 'too small and weak' and became the world's best player?"],
["son","Son Heung-min","s","C","Both Feet","As a kid: basics only. Hours of the same simple drills.","Those boring reps built a superstar who scores with both feet.","Boring is building.","Whose years of simple drills made him great with both feet?"],
["beckham","David Beckham","s","C","Becks","Got a red card at the World Cup. Fans blamed him for the loss.","Kept working. Became the team's captain.","Answer with your play.","Who went from a World Cup red card to team captain?"],
["kobe","Kobe Bryant","k","L","Black Mamba","As a rookie, he shot four airballs in a huge playoff game.","Went straight back to the gym. 5 championships.","Miss? Get in the gym.","Who shot four airballs in the playoffs and later won 5 titles?"],
["jordan","Michael Jordan","k","L","His Airness","Didn't make varsity as a sophomore.","Practiced every morning before school. 6 championships.","Use it as fuel.","Who didn't make varsity and later won 6 championships?"],
["curry","Stephen Curry","k","E","Chef Curry","Big colleges said he was too small.","Shot hundreds every day. Greatest shooter ever.","Reps make shooters.","Who was 'too small' and became the greatest shooter ever?"],
["clark","Caitlin Clark","k","E","From the Logo","Lost the national title game. Two years in a row.","Never stopped shooting. Major college basketball's all-time top scorer.","Keep shooting.","Which all-time college scoring champ lost two title games?"],
["moore","Maya Moore","k","E","Bigger Than Ball","A champion at the top of her game. She stepped away from basketball.","She helped free a man who was in prison for something he didn't do.","People first.","Which champion left basketball to help free an innocent man?"],
["bird","Sue Bird","k","R","The Point Guard","Hurt her knee and missed almost all of her first college season.","Came back. 4 pro titles and 5 Olympic golds.","Make teammates better.","Which point guard won 4 pro titles and 5 Olympic golds?"],
["ionescu","Sabrina Ionescu","k","R","Build Your Own Team","Her school had no girls' team. She was told to go play with dolls.","She recruited her own team. Later: college records and a pro title.","No team? Build one.","Who was told to 'play with dolls' and recruited her own team?"],
["leslie","Lisa Leslie","k","R","First to Dunk","Didn't start playing basketball until 7th grade.","First woman to dunk in a WNBA game. 4 Olympic golds.","Late start? So what.","Who started in 7th grade and was first to dunk in the WNBA?"],
["bueckers","Paige Bueckers","k","R","Bounce Back","A knee injury took away a whole season.","Came back and led her team to the national championship.","Come back stronger.","Who missed a season, then won the national championship?"],
["stewart","Breanna Stewart","k","R","Stewie","Tore her Achilles. Missed a whole season.","Came back the next year: champion and Finals MVP.","One day at a time.","Who came back from a torn Achilles to win Finals MVP?"],
["giannis","Giannis Antetokounmpo","k","R","The Greek Freak","Grew up with so little, he shared one pair of sneakers with his brother.","Worked nonstop. MVP and NBA champion.","Hungry and humble.","Who shared sneakers with his brother and became MVP?"],
["bogues","Muggsy Bogues","k","C","5 Foot 3","The shortest player in NBA history.","Played 14 seasons with speed and smarts.","Use what you've got.","Who is the shortest player in NBA history?"],
["pippen","Scottie Pippen","k","C","From the Bottom","Started college as the team's equipment manager.","Worked his way up. 6 NBA championships.","Start anywhere. Climb.","Who went from equipment manager to 6 championships?"],
["duncan","Tim Duncan","k","C","Plan B","He was a swimmer. A hurricane wrecked his pool.","Tried basketball instead. Won 5 NBA championships.","Plan B can be great.","Which swimmer switched sports after a hurricane and won 5 titles?"],
["serena","Serena Williams","t","L","The Greatest","Learned on cracked public courts. Lots of people doubted her.","Won 23 Grand Slam titles.","Believe first.","Who learned on public courts and won 23 Grand Slams?"],
["king","Billie Jean King","t","L","Game Changer","At 11, she was left out of a team photo for wearing shorts.","Won 39 Grand Slam titles and fought for equal pay for women.","Change the game.","Who was left out of a photo for wearing shorts, then changed tennis?"],
["federer","Roger Federer","t","E","The Maestro","As a kid, he threw rackets and cried after losses.","Learned to stay calm. Won 20 Grand Slams.","Calm is a skill.","Which racket-thrower learned calm and won 20 Grand Slams?"],
["nadal","Rafael Nadal","t","E","Every Point","Injuries knocked him out of the game again and again.","Came back every time. 22 Grand Slams. Never smashed a racket.","Fight for every point.","Who won 22 Grand Slams and never smashed a racket?"],
["venus","Venus Williams","t","E","Equal Pay","At Wimbledon, women were paid less than men.","She spoke up for years. In 2007, the pay became equal.","Speak up the right way.","Who spoke up until Wimbledon paid women the same as men?"],
["gibson","Althea Gibson","t","E","The First","She was kept out of big tournaments because she was Black.","She broke through and won Wimbledon. Twice.","Be the first.","Who broke tennis's color barrier and won Wimbledon twice?"],
["gauff","Coco Gauff","t","R","Coco","Lost her first Grand Slam final and cried on the court.","Came back the next year and won the U.S. Open at 19.","Lose. Learn. Return.","Who cried after her first big final, then won the U.S. Open at 19?"],
["djokovic","Novak Djokovic","t","R","The Wall","Grew up during a war. Practiced in an empty swimming pool.","Won 24 Grand Slams.","Find a way to practice.","Who practiced in an empty pool and won 24 Grand Slams?"],
["ashe","Arthur Ashe","t","R","Class Act","As a kid, he wasn't allowed on the best courts in his city.","Won Wimbledon. Famous for staying calm and kind.","Stay cool. Play your game.","Who was kept off the best courts as a kid and won Wimbledon?"],
["barty","Ash Barty","t","R","The Break","Burned out at 18. She quit tennis and played cricket.","Came back happy. Became number 1 and won Wimbledon.","Rest, then return.","Who quit tennis for cricket, then came back to win Wimbledon?"],
["waters","Anna Leigh Waters","t","R","Pickleball Prodigy","At 10, a hurricane forced her family to leave home.","Her grandpa taught her pickleball there. Pro at 12. World number 1.","Try the new thing.","Which pickleball star learned the game during a hurricane?"],
["agassi","Andre Agassi","t","C","The Climb","Fell all the way to number 141 in the world.","Started over in tiny tournaments. Got back to number 1.","Start over. Climb again.","Who fell to number 141 and climbed back to number 1?"],
["murray","Andy Murray","t","C","Never Done","Lost his first four Grand Slam finals.","Kept coming. Won three, plus two Olympic golds.","Keep knocking.","Who lost his first four Grand Slam finals, then won three?"],
["alcaraz","Carlos Alcaraz","t","C","Lesson Learned","Nerves gave him cramps in a huge match. He lost.","Learned from it. Won Wimbledon five weeks later.","Nerves are a lesson.","Whose nerves cost him a big match weeks before he won Wimbledon?"],
["clijsters","Kim Clijsters","t","C","The Comeback","She retired from tennis. She had a baby.","Came back two years later and won the U.S. Open.","You can always come back.","Who retired, had a baby, and came back to win the U.S. Open?"]
].map(r=>({id:r[0],n:r[1],s:r[2],r:r[3],g:r[4],x:r[5],y:r[6],k:r[7],q:r[8]}));
const CARD={};CARDS.forEach(c=>CARD[c.id]=c);
const RAR={C:{n:"Common",w:62,d:5},R:{n:"Rare",w:26,d:10},E:{n:"Epic",w:10,d:25},L:{n:"Legendary",w:2,d:60}};

/* bosses: t = [taunt, comeback, wrong, wrong] */
const BOSSES={
blame:{n:"The Blamer",e:"👉",c:"OWN",hp:5,intro:"It's NEVER your fault! Quick! Point at somebody!",ouch:["Ow! You owned it!","Stop saying 'my bad'!","Hey! Where's the excuse?","Ugh! No pointing?"],out:"Nobody left to blame… except… me? Noooo…",
 t:[["You lost your mark! Blame the keeper!","My mark. My bad. I've got her now.","KEEPER! That's on you!","I'll blame the grass."],
 ["Bad pass! Say she was too slow!","Nope. My pass. My bad.","You're too SLOW!","The ball did it."],
 ["You lost! Say the ref cheated!","She beat me. I'll be back.","REF! You cheated!","The ref AND the wind."],
 ["No homework? Blame your brother!","I forgot it. That's on me.","He hid it!","The dog ate it. Classic."],
 ["Double fault! It's the sun's fault!","My toss was off. I'll fix it.","Stupid sun!","And these strings!"],
 ["Coach is mad? Point at HER!","'That was me, Coach.'","*points at a teammate*","*points at everyone*"],
 ["Owning it makes you look BAD!","Owning it makes me a leader.","You're right. Hide!","I'll own half of it."]]},
whine:{n:"The Complainer",e:"😤",c:"CONTROL",hp:5,intro:"NOT FAIR! Nothing is EVER fair!",ouch:["Ugh! You just… played on?","Stop being so calm!","Hey! That's not fair!","No whining back?!"],out:"Fine. It was fair. I'll go complain… somewhere else…",
 t:[["The ref missed it! Stop and scream!","Refs miss calls. I play on.","REF! ARE YOU BLIND?","I'll sit down right here."],
 ["It's raining! This game doesn't count!","Same rain for both teams.","Rain game! Doesn't count!","But my hair!"],
 ["Her ball hit the net and dropped in! No fair!","Luck evens out. Next point.","LUCKY! That's cheating!","I quit this point."],
 ["Coach took you out! So unfair!","Cheer loud. Stay ready.","Pout on the bench.","Tell everyone Coach is mean."],
 ["They're bigger than you! Not fair!","Then I'll be quicker and smarter.","Too big. I give up.","Somebody tell the ref!"],
 ["She got picked first! Not you!","First or last, I play the same.","Now I'm not even trying.","This team is rigged!"],
 ["Complain louder! It helps!","Complaining never scored a point.","WAAAAH!","It kind of helps… right?"]]},
excuse:{n:"The Excuse Machine",e:"🤖",c:"REPS",hp:5,intro:"BEEP. Excuse loading… I have one for EVERYTHING.",ouch:["ERROR! No excuse found!","BEEP… that hurt.","Does not compute!","My excuses! Nooo!"],out:"Excuse tank… empty. Powering… down… beep.",
 t:[["Practice? It's too hot out.","I'll bring water. Let's go.","Too hot. Couch time.","I'll practice next year."],
 ["You lost because of your racket.","I lost because I need more reps.","Stupid racket!","And these shoes!"],
 ["Skip wall ball. Nobody will know.","I'll know. Ten minutes. Go.","Nobody's watching. Skip it.","I'll just say I did it."],
 ["Your serve is bad because you're short.","My serve gets better with reps.","Yep. Too short.","I'll wait until I grow."],
 ["You're tired. Good players rest ALL day.","Tired is when the real work starts.","Nap time!","Rest is my whole plan."],
 ["Say you weren't even trying!","I tried. She was better today.","I wasn't even trying!","I had a cold. And a cramp."],
 ["Homework AND practice? Impossible!","Homework first. Then my reps.","Skip both!","Blame the teacher."]]},
hog:{n:"The Ball Hog",e:"🐷",c:"TEAM",hp:5,intro:"MINE! The ball is MINE! All MINE!",ouch:["Hey! You passed it?!","Sharing? Gross!","That was MY shot!","Oink! Not the assist!"],out:"You passed… and everybody cheered? I want… a team…",
 t:[["She's open. So what? SHOOT!","She's got the better shot. Pass.","Shoot! My points!","Dribble through all five!"],
 ["Only YOUR points matter!","The team's score is my score.","Count my points only.","Tell everyone my stats."],
 ["She scored? Don't clap. Be jealous.","Great goal! That's one for us.","No clapping.","It should've been me."],
 ["On the bench? Then don't cheer.","Bench mob! Loudest one here.","Arms crossed. No cheering.","Stare at my shoes."],
 ["She missed? Never pass to her again!","I'll find her again. She'll hit it.","No more passes for her.","Tell Coach to bench her."],
 ["You won! Say it was all YOU.","'My teammates were amazing.'","'I carried them.'","'They're lucky they have me.'"],
 ["Carry the bags? Stars don't do that.","Captains carry the bags.","Not my job.","I'm too good for that."]]},
compare:{n:"The Comparer",e:"🪞",c:"RIVAL",hp:5,intro:"Mirror, mirror… she's better than you. And her. And her, too.",ouch:["Wait… you clapped for her?","Stop racing yourself!","My mirror! It cracked!","You're LEARNING from her?!"],out:"You only race yourself now? Then I've got… nothing… to show you.",
 t:[["She's better than you. Just quit.","She's a free lesson. I'll watch.","Okay. I quit.","She's just lucky."],
 ["Your friend made the top team. Hate her.","Happy for her. Now I chase it.","We're not friends now.","The coach is wrong."],
 ["You're not number 1 anymore. You're NOTHING.","I'm me. And I'm still working.","I'm nothing.","I'll say I'm still number 1."],
 ["A little kid just beat you. Embarrassing!","Good for her. What did she do well?","That didn't count.","I let her win."],
 ["Count everyone's goals. Are you the best?","I count my effort. That's mine.","Count, count, count.","Hide the stats."],
 ["She gets all the attention. Not fair!","Her spotlight doesn't dim mine.","Be mean to her.","Quit the team."],
 ["Only number 1 matters.","Better than last month. That matters.","Number 1 or nothing!","Second is for losers."]]},
showoff:{n:"The Show-Off",e:"🦚",c:"CLASS",hp:5,intro:"Look at ME! I'm the BEST! Tell EVERYBODY!",ouch:["Ow! So… humble!","Where's the bragging?!","You shook her HAND?","No dance? Boring!"],out:"No bragging… no dancing… just class? My feathers… are falling off…",
 t:[["You won! Dance in her face!","Shake her hand. 'Good game.'","Dance, dance, dance!","Point at the scoreboard."],
 ["Tell everyone your score. Loudly.","If they ask, I'll tell them. Quietly.","EVERYBODY! I GOT 20!","Make a poster."],
 ["She's crying. Wave bye-bye!","'Hey. You played hard.'","Bye-bye, loser!","Laugh and point."],
 ["Easy win. Say 'That was SO easy.'","'Good match. Thanks for playing.'","'SO easy.'","Yawn really big."],
 ["You're the star. Skip the cleanup.","Stars carry the bags too.","Not my job.","Let the bench kids do it."],
 ["Post it! 'I'm the GOAT!'","Let my game do the talking.","Post it right now!","Add ten trophies."],
 ["Winners don't say thank you.","Thank my team. Thank my coach.","Thank nobody.","Thank myself."]]},
sore:{n:"The Sore Loser",e:"🌧️",c:"CLASS",hp:5,intro:"We LOST? Then I'm taking my ball and going HOME!",ouch:["Ow! A handshake?!","You said 'good game'?!","No stomping? No fair!","Stop tipping that cap!"],out:"You lost… and you're still okay? Then I guess… the storm… is over…",
 t:[["You lost! Skip the handshake line!","Every hand. Eyes up. 'Good game.'","Straight to the car.","Limp-fish handshake."],
 ["Say she cheated!","She earned it. I'll be back.","CHEATER!","The ref helped her."],
 ["Throw your racket! It feels great!","My racket didn't lose. Next time.","SMASH!","Throw my water bottle too."],
 ["Cry and blame your team!","We win together. We lose together.","It's THEIR fault.","I'm never passing again."],
 ["Tell everyone you weren't trying.","I tried hard. She was better today.","Wasn't even trying.","I had a stomachache."],
 ["Lost once? You're a loser FOREVER!","One game is one game.","I'm a loser forever.","I'm quitting sports."],
 ["Don't clap for the winner. Never!","Clap. That's what strong people do.","Arms crossed.","Boo her."]]},
clique:{n:"The Clique",e:"🙄",c:"KIND",hp:5,intro:"Ew. You can't sit with us. Unless you're cool enough.",ouch:["Ugh! You're being… nice?","Stop including people!","Whatever. That stung.","Kindness?! Gross!"],out:"Everybody's… invited? Even me? …Can I sit with you?",
 t:[["New girl. Ignore her. She's weird.","'Hi! Want to warm up with us?'","Ignore her.","Whisper and giggle."],
 ["Laugh at her shoes. Everyone is.","'Not cool. Let's go.'","Ha ha! Nice shoes!","Take a picture."],
 ["Got a juicy rumor? Spread it!","It stops with me.","Tell everybody!","Add some extra to it."],
 ["Your brother wants to play. Tell him to get lost.","'Sure. You're on my team.'","'Get lost!'","Let him play. Then trip him."],
 ["She's bad at soccer. Don't pick her.","'You're with us. Come on.'","Pick her last. Loudly.","Roll my eyes at her."],
 ["The ref is a kid. Make fun of her calls.","'Thanks, ref.'","Groan at every call.","Laugh when she's wrong."],
 ["Only be nice to the best players.","Nice to everybody. That's the rule.","Only the stars.","Only when Coach is watching."]]},
score:{n:"The Scoreboard",e:"📟",c:"CLASS",hp:6,intro:"I am THE SCOREBOARD. You are whatever number I show. Nothing more.",ouch:["BZZT! Does not compute!","My numbers! They're flickering!","You're MORE than a score?!","ERROR! ERROR!"],out:"You are… more than a number. I'm just a board… with lights. Good game… legend.",
 t:[["You lost 5 to 0. So you are a ZERO.","I'm not a number. I'm a player.","I'm a zero.","Unplug yourself!"],
 ["You won! Now you're better than everyone.","I won a game. Same me.","I'm better than everyone!","Bow down to me!"],
 ["Miss the last shot and nobody will like you.","My team has my back. I have theirs.","Nobody will like me.","Then I won't shoot."],
 ["It's the ref's fault I show this score!","My play. My effort. My score.","Yeah! Blame the ref!","Blame the ball."],
 ["She has more points. She is worth more.","Points aren't people.","She's worth more.","I'll hog the ball to catch up."],
 ["Only the final score matters.","How I played matters too.","Only the score!","Hide the score."],
 ["Lose, and all your practice was wasted.","The work is still mine. I keep it.","All wasted.","I'll never practice again."],
 ["Tell me who you are WITHOUT me.","Teammate. Worker. Good person.","Um… nobody?","Just my trophies."]]}
};
for(const k in BOSSES) BOSSES[k].id=k;

/* pro secrets (shown once, right before the skill is practiced) */
const TIPS={
own:{e:"🙋",h:"My bad",p:"Messed up? Say it fast: 'My bad.' Then play the next one. No excuse needed.",g:"Watch the pros. They tap their chest. That means 'my bad.'"},
bush:{e:"🚫",h:"Weak moves",p:"Blaming. Bragging. Pouting. Eye rolls. Legends just don't do them.",g:"See a weak move? Call it out."},
poker:{e:"😐",h:"Poker face",p:"Never show them you're rattled. Chin up. Same face after a good play or a bad one.",g:"Your body talks. Make it say: I'm fine."},
breathe:{e:"🌬️",h:"The reset",p:"Rattled? Step back. Breathe in slow. Breathe out slow. Then go.",g:"Tennis pros do it before big serves. Watch for it on TV."},
control:{e:"🎛️",h:"Control what you can",p:"You can't control refs, luck, or the other team. You control your effort and your attitude.",g:"Put your energy where it counts."},
mamba:{e:"🐍",h:"Mamba mentality",p:"Kobe Bryant's secret: outwork everybody. Show up early. Fix your weak spots. Every day.",g:"He asked more questions than anybody, too."},
film:{e:"🎬",h:"Find your mistakes",p:"Kobe watched video of his games to FIND his mistakes. They were his to-do list.",g:"A mistake you find is a mistake you can fix."},
messi:{e:"⚽",h:"Messi mentality",p:"Lionel Messi lets his game do the talking. He passes. He works. He points to his team.",g:"One of the best ever. And one of the quietest."},
assist:{e:"🎁",h:"The assist",p:"A great pass is a gift. The scorer gets the cheers. You both get the goal.",g:"Count your assists, not just your points."},
bench:{e:"📣",h:"Bench energy",p:"Not in the game? You still have a job. Be loud. Be ready. Be the best teammate there.",g:"Coaches notice the bench."},
learn:{e:"👀",h:"Free lessons",p:"Someone better than you is not a problem. She's a free lesson. Watch. Ask. Copy. Chase.",g:"Every legend had somebody to chase."},
race:{e:"🏁",h:"Race yourself",p:"Don't ask, 'Am I the best?' Ask, 'Am I better than last month?' That's a race you can win.",g:"That one is all up to you."},
humble:{e:"🙏",h:"Act like you've been there",p:"Big win? Smile. Shake hands. Say thanks. Save the party for your team.",g:"Loud game. Quiet mouth."},
cap:{e:"🧢",h:"Tip your cap",p:"Lost? Look her in the eye. 'Good game.' She earned it today. You'll be back.",g:"It stings. Do it anyway. That's strength."},
captain:{e:"🎖️",h:"What captains do",p:"Captains take the blame and share the credit. They carry the bags. They pick people up.",g:"You don't need an armband to act like one."},
kind:{e:"💛",h:"Fierce and kind",p:"Legends are fierce in the game and kind after it. You get to be both.",g:"Compete like crazy. Then be a good person."},
nerves:{e:"🦋",h:"Butterflies",p:"Butterflies before a big moment? Good. Your body is getting ready. Say: 'I'm ready.'",g:"Every champion gets them."},
one:{e:"1️⃣",h:"One play at a time",p:"Don't play the whole game in your head. Just win THIS point.",g:"Then the next one. Then the next one."},
score:{e:"📟",h:"More than the score",p:"The score tells you what happened. It doesn't tell you who you are.",g:"Win or lose, you're still you."}
};

/* the path. k: L lesson, C sports game, G legend card, B boss, X chest */
const PATH=[
{id:"u1",t:"Tryouts",s:"Every legend starts here",e:"⭐",col:"#2f9e44",n:[
 {k:"L",t:"My Bad",i:"🙋",c:["NEXT"],mix:"first",pre:["tip:own","flush"]},
 {k:"L",t:"Next Play",i:"⏭️",c:["NEXT"],mix:"a",pre:["tip:bush"]},
 {k:"C",t:"First Shootout",i:"⚽",sp:"s",lv:0,tut:1},
 {k:"L",t:"Poker Face",i:"😐",c:["RESET","NEXT"],mix:"b",pre:["tip:poker"]},
 {k:"G",t:"Legend Card",i:"🃏",card:"messi",c:["NEXT"]},
 {k:"B",t:"The Blamer",i:"👉",boss:"blame"}]},
{id:"u2",t:"Own It",s:"No excuses",e:"🙋",col:"#1c7ed6",n:[
 {k:"L",t:"The Reset",i:"🌬️",c:["RESET"],mix:"a",pre:["tip:breathe","breathe"]},
 {k:"L",t:"That's On Me",i:"🙋",c:["OWN"],mix:"b"},
 {k:"L",t:"Play On",i:"🎛️",c:["CONTROL"],mix:"a",pre:["tip:control"]},
 {k:"C",t:"Free Throws",i:"🏀",sp:"k",lv:1},
 {k:"L",t:"No Excuses",i:"🚫",c:["OWN","CONTROL"],mix:"c"},
 {k:"X",t:"Bonus Chest",i:"🎁"},
 {k:"B",t:"The Complainer",i:"😤",boss:"whine"}]},
{id:"u3",t:"Mamba Mentality",s:"Outwork everybody",e:"🐍",col:"#7048e8",n:[
 {k:"L",t:"The Work",i:"🐍",c:["REPS"],mix:"a",pre:["tip:mamba"]},
 {k:"L",t:"Weak Spots",i:"🔁",c:["REPS","OWN"],mix:"b"},
 {k:"G",t:"Legend Card",i:"🃏",card:"kobe",c:["REPS"]},
 {k:"L",t:"Find Your Mistakes",i:"🎬",c:["REPS","OWN"],mix:"c",pre:["tip:film"]},
 {k:"C",t:"Win the Point",i:"🎾",sp:"t",lv:1},
 {k:"L",t:"Coachable",i:"👂",c:["COACH"],mix:"a"},
 {k:"B",t:"The Excuse Machine",i:"🤖",boss:"excuse"}]},
{id:"u4",t:"Messi Mentality",s:"Team first",e:"⚽",col:"#e8590c",n:[
 {k:"L",t:"Let Your Game Talk",i:"🤫",c:["TEAM","CLASS"],mix:"a",pre:["tip:messi"]},
 {k:"L",t:"The Assist",i:"🎁",c:["TEAM"],mix:"b",pre:["tip:assist"]},
 {k:"C",t:"Shootout",i:"⚽",sp:"s",lv:2},
 {k:"L",t:"Bench Energy",i:"📣",c:["TEAM","CONTROL"],mix:"c",pre:["tip:bench"]},
 {k:"G",t:"Legend Card",i:"🃏",card:"wambach",c:["TEAM"]},
 {k:"X",t:"Bonus Chest",i:"🎁"},
 {k:"B",t:"The Ball Hog",i:"🐷",boss:"hog"}]},
{id:"u5",t:"Someone Better",s:"Chase. Don't compare.",e:"👀",col:"#0c8599",n:[
 {k:"L",t:"Free Lessons",i:"👀",c:["RIVAL"],mix:"a",pre:["tip:learn"]},
 {k:"L",t:"Race Yourself",i:"🏁",c:["RIVAL","REPS"],mix:"b",pre:["tip:race"]},
 {k:"C",t:"Kitchen Rally",i:"🏓",sp:"p",lv:2},
 {k:"L",t:"Happy for Her",i:"👏",c:["RIVAL","TEAM"],mix:"c"},
 {k:"G",t:"Legend Card",i:"🃏",card:"curry",c:["RIVAL"]},
 {k:"L",t:"Sports IQ",i:"🧠",c:["RIVAL","COACH"],mix:"iq"},
 {k:"B",t:"The Comparer",i:"🪞",boss:"compare"}]},
{id:"u6",t:"Win With Class",s:"Act like you've been there",e:"🏆",col:"#c2255c",n:[
 {k:"L",t:"Stay Humble",i:"🙏",c:["CLASS"],mix:"a",pre:["tip:humble"]},
 {k:"L",t:"Great Shot",i:"👏",c:["CLASS","TEAM"],mix:"b"},
 {k:"C",t:"Free Throws",i:"🏀",sp:"k",lv:3},
 {k:"G",t:"Legend Card",i:"🃏",card:"federer",c:["CLASS"]},
 {k:"L",t:"The Winner's Job",i:"🤝",c:["CLASS","KIND"],mix:"c"},
 {k:"X",t:"Bonus Chest",i:"🎁"},
 {k:"B",t:"The Show-Off",i:"🦚",boss:"showoff"}]},
{id:"u7",t:"Lose With Class",s:"Tip your cap",e:"🧢",col:"#e03131",n:[
 {k:"L",t:"Tip Your Cap",i:"🧢",c:["CLASS"],mix:"a",pre:["tip:cap"]},
 {k:"L",t:"Not Fair?",i:"😤",c:["CONTROL","CLASS"],mix:"b"},
 {k:"C",t:"Win the Point",i:"🎾",sp:"t",lv:3},
 {k:"L",t:"Lessons in Losses",i:"📝",c:["CLASS","COACH","OWN"],mix:"c"},
 {k:"G",t:"Legend Card",i:"🃏",card:"gauff",c:["CLASS"]},
 {k:"B",t:"The Sore Loser",i:"🌧️",boss:"sore"}]},
{id:"u8",t:"The Captain",s:"Great teammate. Great person.",e:"🎖️",col:"#f08c00",n:[
 {k:"L",t:"What Captains Do",i:"🎖️",c:["TEAM","OWN"],mix:"a",pre:["tip:captain"]},
 {k:"L",t:"Fierce and Kind",i:"💛",c:["KIND"],mix:"b",pre:["tip:kind"]},
 {k:"C",t:"Kitchen Rally",i:"🏓",sp:"p",lv:3},
 {k:"L",t:"Off the Field",i:"🌟",c:["KIND"],mix:"c"},
 {k:"G",t:"Legend Card",i:"🃏",card:"moore",c:["KIND"]},
 {k:"L",t:"Pick Her Up",i:"🤝",c:["TEAM","KIND"],mix:"a"},
 {k:"X",t:"Bonus Chest",i:"🎁"},
 {k:"B",t:"The Clique",i:"🙄",boss:"clique"}]},
{id:"u9",t:"Legend Mode",s:"Put it all together",e:"👑",col:"#5f3dc4",n:[
 {k:"L",t:"Butterflies",i:"🦋",c:["CLUTCH"],mix:"a",pre:["tip:nerves"]},
 {k:"L",t:"One Play",i:"1️⃣",c:["CLUTCH","RESET"],mix:"b",pre:["tip:one"]},
 {k:"C",t:"Final Shootout",i:"⚽",sp:"s",lv:4},
 {k:"L",t:"More Than the Score",i:"📟",c:["RIVAL","CLASS"],mix:"c",pre:["tip:score"]},
 {k:"G",t:"Legend Card",i:"🃏",card:"serena",c:["CLUTCH"]},
 {k:"L",t:"Legend Check",i:"👑",c:null,mix:"mixed"},
 {k:"B",t:"The Scoreboard",i:"📟",boss:"score"}]}
];
PATH.forEach(u=>u.n.forEach((n,i)=>n.id=u.id+'-'+i));
const BOSSORDER=["blame","whine","excuse","hog","compare","showoff","sore","clique","score"];

/* lesson recipes */
const MIX={
 first:["sit:move","sit:move","tf","sit:self","build","sit:move"],
 a:["sit:move","sort","iq","sit:self","clutch","match","sit:tm","tf","sit:move"],
 b:["sit:self","blank","iq","sit:move","clutch","tf","sit:trap","build","iq"],
 c:["sit:tm","sit:move","iq","sort","sit:trap","blank","card","sit:self","tf"],
 iq:["iqp","sit:move","iqp","tf","clutch","iqp","build","sit:self","iqp"],
 mixed:["sit:any","iq","sort","sit:any","match","tf","sit:any","card","blank","clutch"],
 story:["sit:move","tf","sit:self"]
};
const ENDSLOTS=["sit:any","sit:any","sit:any","iq","iq","tf","blank","sort","match","build","card","tf"];

const PRAISE=["Legend move!","That's it!","Big time!","Money!","Nailed it!","Smart read!","Locked in!","That's the stuff!"];
const NOTYET=["Not quite.","Close one.","Good try.","Missed that one."];
const FLUSHED=["Owned it. Next play!","My bad. Moving on!","Owned. Lock in!","Got it. Next one!"];
const COACHSAY=["Let's get some reps.","Ready to work?","One lesson. Let's go.","Legends show up every day.","Courts are open.","New day, new reps."];
const RES={cb:["{n} comebacks. That's what legends do.","You missed, owned it, and came back. Legend."],
 clean:["Clean game. You were locked in.","Sharp from the first point."],
 grind:["Tough one, and you finished it. That's the stuff.","Hard game. You stayed in it. Respect."],
 ok:["Good work. Reps like that add up.","Solid. Stack another one tomorrow."]};

const TIERS=["Rec League","Travel Team","Academy","Varsity","College","The Pros","Legend League"];
const TEAMS=[["Thunder Hawks","🦅"],["Ice Wolves","🐺"],["Sand Sharks","🦈"],["Storm Bulls","🐂"],["Night Owls","🦉"],["Rocket Frogs","🐸"],["Fire Ants","🐜"],["Turbo Turtles","🐢"],["Lightning Bugs","🐞"],["Desert Foxes","🦊"],["Laser Llamas","🦙"],["Dino Dogs","🦖"],["Comet Cats","🐱"],["Blaze Bees","🐝"],["Power Pandas","🐼"],["Speedy Sloths","🦥"],["Tornado Toads","🌪️"],["Polar Pumas","🐆"],["Jungle Jets","🦜"],["Cactus Kings","🌵"],["Volt Vipers","🐍"],["Galaxy Gators","🐊"],["Hammer Hogs","🐗"],["Bolt Bunnies","🐰"]];
const TITLES=[[1,"Rookie"],[3,"Prospect"],[5,"Starter"],[8,"All-Star"],[12,"MVP"],[16,"Legend"],[20,"G.O.A.T."]];
const COLORS=["#c92a2a","#e8590c","#f08c00","#2f9e44","#0c8599","#1c7ed6","#364fc7","#7048e8","#c2255c","#212529","#f8f9fa","#ffd43b"];

/* daily quests: g = goal by tier; m = 'max' means best single run counts */
const QDEF={
 xp:{e:"⚡",t:n=>`Earn ${n} XP`,g:[60,100,150]},
 lessons:{e:"📘",t:n=>`Finish ${n} lesson${n>1?"s":""}`,g:[1,2,3]},
 combo:{e:"🔥",t:n=>`Get ${n} right in a row`,g:[5,7,10],m:1},
 strike:{e:"🕹️",t:n=>`Hit your target ${n} times in sports games`,g:[6,10,14]},
 breath:{e:"🌬️",t:n=>`Take ${n} reset breaths`,g:[2,3,4]},
 endless:{e:"🔥",t:n=>`Score ${n} in Rally Mode`,g:[8,12,18],m:1},
 gg:{e:"🤝",t:()=>"Send a GG in the League",g:[1,1,1]},
 story:{e:"📖",t:n=>`Read ${n} card stor${n>1?"ies":"y"}`,g:[1,2,3]},
 rip:{e:"🃏",t:n=>`Rip ${n} pack${n>1?"s":""}`,g:[1,1,2]}
};
const BADGES=[
 {id:"first",e:"🎬",n:"First Rep",d:"Finish your first lesson",f:s=>s.st.lessons>=1},
 {id:"cb10",e:"⚡",n:"Comeback Kid",d:"Make 10 comebacks",f:s=>s.st.cb>=10},
 {id:"cb50",e:"🌟",n:"Comeback Queen",d:"Make 50 comebacks",f:s=>s.st.cb>=50},
 {id:"cb200",e:"👑",n:"Comeback Legend",d:"Make 200 comebacks",f:s=>s.st.cb>=200},
 {id:"fl25",e:"🙋",n:"Owns It",d:"Own 25 mistakes",f:s=>s.st.flush>=25},
 {id:"fl100",e:"🎖️",n:"Captain Material",d:"Own 100 mistakes",f:s=>s.st.flush>=100},
 {id:"br20",e:"🧊",n:"Ice Water",d:"Take 20 reset breaths",f:s=>s.st.breath>=20},
 {id:"br100",e:"🥶",n:"Ice in the Veins",d:"Take 100 reset breaths",f:s=>s.st.breath>=100},
 {id:"st3",e:"🔥",n:"Heating Up",d:"3-day streak",f:s=>s.streak.best>=3},
 {id:"st7",e:"☄️",n:"On Fire",d:"7-day streak",f:s=>s.streak.best>=7},
 {id:"st30",e:"🌋",n:"Unstoppable",d:"30-day streak",f:s=>s.streak.best>=30},
 {id:"real5",e:"🐍",n:"Extra Work",d:"5 days of extra work",f:s=>s.st.real>=5},
 {id:"real20",e:"🌅",n:"Mamba Hours",d:"20 days of extra work",f:s=>s.st.real>=20},
 {id:"real50",e:"🏛️",n:"Built Different",d:"50 days of extra work",f:s=>s.st.real>=50},
 {id:"boss1",e:"🥊",n:"Boss Beater",d:"Beat a boss",f:s=>s.st.boss>=1},
 {id:"boss5",e:"🛡️",n:"Boss Hunter",d:"Beat 5 bosses",f:s=>s.st.boss>=5},
 {id:"hof",e:"🏆",n:"Hall of Famer",d:"Beat The Scoreboard",f:s=>!!s.bossWon.score},
 {id:"ace",e:"🎯",n:"Ace",d:"Win all 3 rounds of an Arcade game",f:s=>s.st.aces>=1},
 {id:"build20",e:"🧱",n:"Builder",d:"Place 20 blocks in your arena",f:s=>(s.park||[]).filter(x=>x).length>=20},
 {id:"build60",e:"🏟️",n:"Arena Boss",d:"Place 60 blocks in your arena",f:s=>(s.park||[]).filter(x=>x).length>=60},
 {id:"card10",e:"🃏",n:"Collector",d:"Collect 10 legends",f:s=>Object.keys(s.cards).length>=10},
 {id:"card25",e:"📚",n:"Historian",d:"Collect 25 legends",f:s=>Object.keys(s.cards).length>=25},
 {id:"cardall",e:"💎",n:"Full Set",d:"Collect every legend",f:s=>Object.keys(s.cards).length>=CARDS.length},
 {id:"rip1",e:"🎴",n:"First Rip",d:"Rip your first pack",f:s=>s.st.rips>=1},
 {id:"rip50",e:"📦",n:"Rip City",d:"Rip 50 packs",f:s=>s.st.rips>=50},
 {id:"hit",e:"💥",n:"Monster Hit",d:"Pull a monster hit",f:s=>s.st.bigHit>=1},
 {id:"read15",e:"📖",n:"Scout",d:"Read 15 card stories",f:s=>Object.keys(s.read||{}).length>=15},
 {id:"trade5",e:"🔁",n:"Fair Trader",d:"Make 5 trades",f:s=>s.st.trades>=5},
 {id:"sell10",e:"🏷️",n:"Dealer",d:"Sell 10 slabs",f:s=>s.st.sold>=10},
 {id:"walk3",e:"🧊",n:"Cool Head",d:"Let 3 pricey auctions go",f:s=>s.st.walk>=3},
 {id:"set1",e:"🗂️",n:"Set Builder",d:"Finish a sport set",f:s=>Object.keys(s.sets||{}).length>=1},
 {id:"gg5",e:"🤝",n:"Class Act",d:"Send 5 GGs",f:s=>s.st.gg>=5},
 {id:"end25",e:"🔥",n:"Rally Star",d:"Score 25 in Rally Mode",f:s=>s.st.endless>=25},
 {id:"promo",e:"📈",n:"Moving Up",d:"Get promoted in the League",f:s=>s.st.promos>=1},
 {id:"lv8",e:"⭐",n:"All-Star",d:"Reach level 8",f:s=>levelOf(s.xp)>=8}
];
const SHOP=[
 {id:"freeze",e:"🧊",n:"Streak Freeze",d:"Saves your streak if you miss a day",p:80},
 {id:"j:pin",e:"👕",n:"Pinstripes",d:"Jersey style",p:80},
 {id:"j:hoop",e:"👕",n:"Hoops",d:"Jersey style",p:80},
 {id:"j:sash",e:"👕",n:"Sash",d:"Jersey style",p:100},
 {id:"j:fade",e:"👕",n:"City Fade",d:"Jersey style",p:150},
 {id:"j:gold",e:"👕",n:"Solid Gold",d:"Jersey style",p:300},
 {id:"fx:fire",e:"🎆",n:"Fireworks",d:"Win celebration",p:120},
 {id:"fx:money",e:"💸",n:"Gem Rain",d:"Win celebration",p:120},
 {id:"fx:bolt",e:"⚡",n:"Lightning",d:"Win celebration",p:120},
 {id:"fx:goat",e:"🐐",n:"Goat Storm",d:"Win celebration",p:200}
];
const FXSET={confetti:null,fire:["🎆","✨","🎇"],money:["💎","💎","✨"],bolt:["⚡","🌩️","✨"],goat:["🐐","🐐","⭐"]};

/* building blocks for My Arena: [id, emoji, name, price in gems] */
const BLOCKS=[
 ["plank","","Hardwood court",3],["court","","Blue court",3],["dirt","","Clay court",2],["chalk","","White line",2],
 ["net","","Net",4],["fence","","Fence",2],["seats","💺","Seats",4],["bench","🪑","Team bench",5],
 ["stone","","Stone path",2],["sand","","Sand",2],["water","","Water",3],["tree","🌳","Tree",4],
 ["flag","🚩","Corner flag",5],["fan","🙌","Fans",6],["light","💡","Stadium light",10],["snack","🍿","Snack stand",15],
 ["goal","🥅","Soccer goal",12],["hoop","🏀","Hoop",12],["rack","🎾","Racket rack",12],["board","📟","Scoreboard",25],
 ["tv","📺","Jumbotron",40],["fire","🎆","Fireworks",30],["gold","","Gold block",40],["trophy","🏆","Trophy",60],["goat","🐐","Coach G statue",80]
];
const BLK={};BLOCKS.forEach(b=>BLK[b[0]]={id:b[0],e:b[1],n:b[2],p:b[3]});
const LOOTC=["plank","plank","court","chalk","fence","fence","seats","seats","tree","stone","sand","dirt","water","bench","flag","fan","net"];
const LOOTR=["light","snack","goal","hoop","rack","board","fire","tv"];
