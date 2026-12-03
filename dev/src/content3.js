/* ================= CONTENT 3: legends, bosses, pro secrets, the path, rewards ================= */
/* [id, name, sport, rarity, tagline, the struggle, the comeback, pro secret, trivia question] */
const CARDS=[
["ryan","Nolan Ryan","b","L","The Ryan Express","Walked more batters than any pitcher ever: 2,795.","Also struck out the most ever: 5,714. Threw 7 no-hitters.","Keep throwing.","Which pitcher has the most strikeouts AND the most walks ever?"],
["ruth","Babe Ruth","b","E","The Sultan of Swat","Struck out 1,330 times.","Kept swinging big. 714 home runs.","Don't fear the strikeout.","Who struck out 1,330 times and hit 714 homers?"],
["koufax","Sandy Koufax","b","E","Lefty Legend","For six years he was wild. Walks everywhere.","A catcher told him not to throw so hard. He listened and became unhittable.","Listen to good advice.","Which lefty became great after a catcher's tip?"],
["ohtani","Shohei Ohtani","b","L","Two-Way Superstar","Had major elbow surgery. Twice.","Did his rehab drills every single day. Came back to pitch AND hit.","Do the daily work.","Who came back from two elbow surgeries to pitch and hit?"],
["yamamoto","Yoshinobu Yamamoto","b","R","Bounce-Back Ace","His first big-league game: 5 runs in 1 inning. Ouch.","He kept working. The next year he was World Series MVP.","One bad game isn't you.","Whose first big-league start lasted one inning before he became World Series MVP?"],
["freeman","Freddie Freeman","b","R","Walk-Off Freddie","He could barely run on a badly sprained ankle.","Hit a walk-off grand slam in the World Series anyway.","Find a way.","Who hit a World Series walk-off grand slam on a bad ankle?"],
["kershaw","Clayton Kershaw","b","E","The Ace","Lost some huge playoff games. People said he couldn't win the big one.","He kept taking the ball. Became a World Series champion.","Want the ball again.","Which ace kept taking the ball after tough playoff losses?"],
["abbott","Jim Abbott","b","R","No Excuses","Born with one hand.","Pitched ten years in the big leagues. Threw a no-hitter.","No excuses.","Who threw a no-hitter with one hand?"],
["rivera","Mariano Rivera","b","E","The Closer","Gave up the hit that lost the 2001 World Series.","Came right back. Most saves ever: 652.","Short memory.","Which closer lost a World Series and finished with the most saves ever?"],
["judge","Aaron Judge","b","R","All Rise","His first weeks in the majors, he struck out in half his at-bats.","Fixed his swing that winter. Hit 52 homers the next year.","Fix it. Don't quit it.","Who struck out in half his first at-bats, then hit 52 homers?"],
["jeter","Derek Jeter","b","R","The Captain","Made 56 errors in one minor-league season.","Took extra grounders every day. Won 5 Gold Gloves.","Extra reps.","Who made 56 errors in a season and later won 5 Gold Gloves?"],
["maddux","Greg Maddux","b","R","The Professor","Never threw the hardest.","Hit his spots instead. 355 wins and 18 Gold Gloves.","Location beats power.","Which pitcher won 355 games with control, not speed?"],
["jackie","Jackie Robinson","b","L","Number 42","Crowds booed him and yelled at him just for the color of his skin.","He kept his cool and let his game talk. He changed baseball forever.","Stay cool. Play your game.","Who kept his cool through it all and changed baseball forever?"],
["piazza","Mike Piazza","b","C","Pick 1,390","Drafted 1,390th. Almost dead last.","Outworked everybody. Hall of Fame catcher.","Your draft spot doesn't matter.","Which Hall of Famer was drafted 1,390th?"],
["muncy","Max Muncy","b","C","Second Chance","Got cut. Almost quit baseball.","Rebuilt his swing. Became an All-Star and a champion.","Cut isn't the end.","Who almost quit after being cut, then became an All-Star?"],
["betts","Mookie Betts","b","R","Too Small?","At age 5, coaches said he was too small to play.","His mom started her own team. He grew up to be an MVP.","Too small? Prove it wrong.","Whose mom started a team because coaches said he was too small?"],
["hoffman","Trevor Hoffman","b","C","New Position","He was a shortstop who couldn't hit.","Switched to pitcher. 601 saves and the Hall of Fame.","Try a new role.","Which shortstop who couldn't hit became a Hall of Fame closer?"],
["brady","Tom Brady","f","L","Pick 199","198 players were picked before him.","Outworked all of them. 7 Super Bowl wins.","Earn it every day.","Who was picked 199th and won 7 Super Bowls?"],
["mahomes","Patrick Mahomes","f","E","Comeback King","Down 24 to 0 in a playoff game.","Went one drive at a time. Won 51 to 31.","One play at a time.","Whose team came back from 24 to 0 to win a playoff game?"],
["hurts","Jalen Hurts","f","E","Team First","Got benched at halftime of the national championship.","Cheered for his replacement. Kept working. Super Bowl MVP.","Great teammate, even on the bench.","Who got benched in a title game and later won Super Bowl MVP?"],
["warner","Kurt Warner","f","R","Aisle 5 to MVP","No NFL team wanted him. He stocked shelves at a grocery store.","Kept throwing every day. Super Bowl MVP.","Stay ready.","Who went from stocking grocery shelves to Super Bowl MVP?"],
["kupp","Cooper Kupp","f","R","Film Junkie","No big college wanted him.","Out-studied everyone. Super Bowl MVP.","Out-prepare them.","Which receiver with no big-college offers won Super Bowl MVP?"],
["purdy","Brock Purdy","f","C","Mr. Irrelevant","Picked dead last in the whole draft.","Prepared like a starter. Led his team to the Super Bowl.","Last pick, first effort.","Who was the very LAST pick in the draft and started a Super Bowl?"],
["allen","Josh Allen","f","R","Zero Stars","No big college offered him a spot.","Started at a tiny junior college. Became NFL MVP.","Start small. Dream big.","Which MVP quarterback had no big-college offers?"],
["manning","Peyton Manning","f","R","The Sheriff","Threw 28 interceptions as a rookie. That's the record.","Studied film like crazy. Won 5 MVPs.","Learn from every pick.","Who threw 28 picks as a rookie and then won 5 MVPs?"],
["rice","Jerry Rice","f","E","The Hill","Small school. Not the fastest guy.","Ran a giant hill every day. Greatest receiver ever.","Outwork everybody.","Which receiver ran a giant hill every day?"],
["nacua","Puka Nacua","f","C","Pick 177","176 players were drafted before him.","Set the rookie record for receiving yards.","Be ready for your shot.","Which fifth-round pick set the rookie record for receiving yards?"],
["stafford","Matthew Stafford","f","C","Keep Showing Up","Twelve seasons. Zero playoff wins.","Never stopped competing. Then he won the Super Bowl.","Keep showing up.","Who waited twelve seasons for a playoff win, then won it all?"],
["brees","Drew Brees","f","C","Too Short?","Too short, they said. Then a bad shoulder injury.","Rehabbed every day. Super Bowl MVP.","Rehab is reps.","Which 'too short' QB came back from a shoulder injury to win Super Bowl MVP?"],
["jordan","Michael Jordan","k","L","His Airness","Didn't make varsity as a sophomore.","Practiced every morning before school. 6 championships.","Use it as fuel.","Who didn't make varsity and later won 6 championships?"],
["kobe","Kobe Bryant","k","E","Black Mamba","As a rookie, he shot four airballs in a huge playoff game.","Went straight back to the gym. 5 championships.","Miss? Get in the gym.","Who shot four airballs in the playoffs and later won 5 titles?"],
["curry","Stephen Curry","k","E","Chef Curry","Big colleges said he was too small.","Shot hundreds every day. Greatest shooter ever.","Reps make shooters.","Who was 'too small' and became the greatest shooter ever?"],
["lebron","LeBron James","k","R","The King","Lost in the NBA Finals six times.","Kept coming back. Won championships with three teams.","Lose. Learn. Return.","Which superstar lost six Finals and kept coming back to win?"],
["giannis","Giannis Antetokounmpo","k","R","The Greek Freak","Grew up with so little, he shared one pair of sneakers with his brother.","Worked nonstop. MVP and NBA champion.","Hungry and humble.","Who shared sneakers with his brother and became MVP?"],
["reaves","Austin Reaves","k","C","Undrafted","Nobody drafted him.","Earned his spot one practice at a time. Became an NBA starter.","Earn your minutes.","Which guard went undrafted and became an NBA starter?"],
["jokic","Nikola Jokić","k","R","The Joker","Picked 41st. TV showed a taco commercial instead of his pick! 🌮","Didn't care. Became MVP and a champion.","Let them sleep on you.","Who got drafted during a taco commercial and became MVP?"],
["bogues","Muggsy Bogues","k","C","5 Foot 3","The shortest player in NBA history.","Played 14 seasons with speed and smarts.","Use what you've got.","Who is the shortest player in NBA history?"],
["pippen","Scottie Pippen","k","C","From the Bottom","Started college as the team's equipment manager.","Worked his way up. 6 NBA championships.","Start anywhere. Climb.","Who went from equipment manager to 6 championships?"],
["messi","Lionel Messi","s","L","La Pulga","The smallest kid on every team. Lost four big finals with his country.","Never stopped. Won the World Cup.","Small is fine. Quitting is not.","Who lost four finals with his country, then won the World Cup?"],
["kane","Harry Kane","s","R","Never Stopped Scoring","A big club's youth team cut him when he was a kid.","Kept scoring everywhere. England's all-time top scorer.","Cut? Keep scoring.","Who was cut as a kid and became England's all-time top scorer?"],
["vardy","Jamie Vardy","s","C","The Long Road","Cut at 16 for being too small. Worked in a factory.","Played in tiny leagues. Then won the Premier League.","Take the long road.","Who went from factory work to Premier League champion?"],
["lloyd","Carli Lloyd","s","R","Hat Trick Hero","Got cut from a national youth team. Almost quit.","Trained harder. Scored 3 goals in a World Cup final.","Turn 'cut' into fuel.","Who almost quit, then scored a hat trick in a World Cup final?"],
["beckham","David Beckham","s","C","Becks","Got a red card at the World Cup. Fans blamed him for the loss.","Kept working. Became the team's captain.","Answer with your play.","Who went from a World Cup red card to team captain?"],
["son","Son Heung-min","s","C","Both Feet","As a kid: basics only. Hours of the same simple drills.","Those boring reps built a superstar who scores with both feet.","Boring is building.","Whose years of simple drills made him great with both feet?"],
["modric","Luka Modrić","s","C","Small but Mighty","Coaches said he was too small and too weak.","Won the award for best player in the world.","Skill beats size.","Who was called 'too small and weak' and became the world's best player?"],
["morgan","Alex Morgan","s","C","Late Start","Didn't join a club team until age 14.","Worked to catch up. Won 2 World Cups.","It's never too late.","Who started club soccer at 14 and won 2 World Cups?"]
].map(r=>({id:r[0],n:r[1],s:r[2],r:r[3],g:r[4],x:r[5],y:r[6],k:r[7],q:r[8]}));
const CARD={};CARDS.forEach(c=>CARD[c.id]=c);
const RAR={C:{n:"Common",w:62,d:5},R:{n:"Rare",w:26,d:10},E:{n:"Epic",w:10,d:25},L:{n:"Legendary",w:2,d:60}};

/* bosses: t = [taunt, comeback, wrong, wrong] */
const BOSSES={
melt:{n:"The Meltdown",e:"🌋",c:"NEXT",hp:5,intro:"RAAAH! Mistakes make me EXPLODE!",ouch:["Ow! Too calm!","Stop being so chill!","Grrr… that hurt!","No fair! You flushed it!"],out:"So… calm… I'm… cooling… down… 🧊",
 t:[["You struck out! THROW YOUR BAT!","Nope. Flush it. Next at-bat.","Good idea! *throws bat*","And my helmet too!"],
 ["Error! SCREAM at the sky!","Deep breath. Next play.","AAAAHHH!","I'll scream at my glove."],
 ["You walked him! Kick the dirt!","So what? Next batter's mine.","Kick, kick, kick!","I'll kick the rosin bag."],
 ["Be MAD all game!","Mad for three seconds. Then done.","Mad forever!","Mad AND grumpy."],
 ["Slam something! It feels good!","Calm feels better. Calm wins.","SLAM!","Where's a door?"],
 ["Everyone saw you mess up!","So what? Watch my next play.","I'm hiding in the dugout.","I'll blame my cleats."],
 ["Your face is getting HOT! Blow up!","Hot face means time to breathe.","KABOOM!","Steam time!"]]},
doubt:{n:"Doubt",e:"👻",c:"CLUTCH",hp:5,intro:"Booo… you can't do it…",ouch:["Eek! You believe in you?","Stop being so sure!","That stings…","Boo-hoo!"],out:"You… believe in yourself? I'm fading… boooo…",
 t:[["You'll walk this batter. I know it.","One pitch. Hit the glove.","Yeah… probably.","I'll walk two!"],
 ["You're not good enough.","I've done the work. I'm ready.","You're right.","Nobody is."],
 ["Remember last time? You blew it.","That's gone. This is a new one.","Oh no. You're right.","I'll blow it again."],
 ["Don't shoot. You'll miss.","Shooters shoot.","Okay. I'll pass forever.","I'll close my eyes."],
 ["Everyone is better than you.","I race me. And I'm getting better.","It's true…","I'll trip them."],
 ["What if you mess up?","Then I flush it. Next play.","Then my life is over.","I better not try."],
 ["Those butterflies mean you're scared!","They mean I'm READY.","I'm so scared.","I need to go home."]]},
couch:{n:"Couch Potato",e:"🥔",c:"REPS",hp:5,intro:"Yaaawn… drills are boring. Come sit with me.",ouch:["Ugh, you're making me tired!","Stop working so hard!","My cushion!","So… much… effort…"],out:"Fine… I'll get up… *does one push-up*… huh. That's not so bad.",
 t:[["Skip your drills. Nobody will know.","I'll know. Reps time.","True! Couch time!","I'll do them next year."],
 ["You're already good. Why practice?","Good isn't done. Pros still practice.","Yeah, I'm perfect.","Practice is for bad players."],
 ["Do it tomorrow…","Ten minutes. Right now.","Tomorrow sounds great.","Or the day after."],
 ["Drills are sooo boring.","Boring is building.","So boring. Nap time.","Only fun stuff for me."],
 ["Just tell Coach you did them.","I don't fake reps.","Great plan!","I'll say I did double!"],
 ["One day off won't hurt… or ten…","Streaks build legends.","Ten days off!","A whole month!"],
 ["Talent is all you need.","Hard work beats lazy talent.","I was born great.","Work is for losers."]]},
blame:{n:"The Blamer",e:"👉",c:"TEAM",hp:6,intro:"It's NEVER my fault. It's YOURS!",ouch:["That's YOUR fault!","Hey! No fair!","Stop owning it!","Ow! My finger!"],out:"It's… it's… MY fault? I've never said that before. Weird.",
 t:[["Your shortstop lost the game!","We win and lose together.","Yeah! His fault!","And the catcher's!"],
 ["The ump cheated you!","Can't control the ump. Next pitch.","He's blind!","I'm telling my mom."],
 ["Your glove made that error.","My bad. I'll get the next one.","Bad glove!","Bad sun, too."],
 ["Your team is trash.","That's my squad. I've got their backs.","Total trash.","Trade them all."],
 ["Say it's the coach's fault!","Coach is helping me. I own my game.","Coach is why I stink.","Fire everybody!"],
 ["The field was bumpy. Not your fault.","No excuses. I'll stay down on it.","Dumb field.","I'll sue the grass."],
 ["Point your finger! It's fun!","I point my thumb at me first.","👉👉👉","I'll use both hands."]]},
excuse:{n:"The Excuse Machine",e:"🤖",c:"COACH",hp:6,intro:"BEEP. EXCUSE LOADED.",ouch:["ERROR!","DOES NOT COMPUTE!","BZZT!","EXCUSE REJECTED!"],out:"ERROR. NO EXCUSES FOUND. SHUTTING DOWN… bzzt.",
 t:[["BEEP. 'The sun was in my eyes.'","No excuses. I'll adjust.","Stupid sun!","And the moon."],
 ["BEEP. 'Coach doesn't like me.'","Coach corrects me because he believes in me.","He hates me.","I hate drills anyway."],
 ["BEEP. 'I didn't have time for drills.'","I'll make ten minutes.","Zero time. Ever.","My dog needed me."],
 ["BEEP. 'That tip is too hard.'","Hard now. Easy later.","Too hard. Skip it.","Tips are dumb."],
 ["BEEP. 'I'm just having a bad day.'","I can still give great effort.","Bad day. I give up.","Bad year, actually."],
 ["BEEP. 'Nobody told me.'","My bad. I'll ask next time.","Not my job to listen.","I was looking at a bird."],
 ["BEEP. 'My cleats are too slow.'","Cleats don't hustle. I do.","I need $500 cleats.","And slow socks."]]},
glitch:{n:"Glitch",e:"👾",c:"GAMER",hp:6,intro:"GG? Never heard of it. RAGE QUIT!",ouch:["Lag! That was lag!","No fair, you're calm!","My pixels!","Reported!"],out:"You… finished the game… and said GG? Does not compute… 💥",
 t:[["You threw a pick! QUIT THE GAME!","Nope. Next drive.","Rage quit!","Unplug everything!"],
 ["LAG! Smash the controller!","Breathe. Controllers cost money.","SMASH!","Bite it!"],
 ["This game CHEATS!","Nah. I'll learn what beat me.","Total cheater game.","I'm suing the game."],
 ["You lost? Say he hacked!","'GG. Rematch?'","HACKER!","I let him win."],
 ["Down 14? It's over!","Two scores. Let's go.","It's over.","I'll play with my eyes closed."],
 ["You won! Rub it in!","'GG. That was fun.'","'You're trash!'","Victory dance in his face."],
 ["Squeeze that controller tighter!","Loose hands. Cool head.","SQUEEZE!","Chew the cord!"]]},
jitters:{n:"The Jitters",e:"😰",c:"CLUTCH",hp:6,intro:"B-b-big moment! P-p-panic with me!",ouch:["Eep!","S-s-stop being calm!","Yikes!","Too s-s-steady!"],out:"You're… calm? In a big moment? I've got n-n-nothing.",
 t:[["Your heart is POUNDING! Bad sign!","That's my engine warming up.","I'm doomed!","Call a doctor!"],
 ["Everybody is watching!","Cool. Watch this.","I'm hiding.","I'll wave at them all."],
 ["Hurry! Go fast! FASTER!","Slow breath. My pace.","GO GO GO!","Super speed!"],
 ["Think about missing!","I think about my target.","Miss, miss, miss…","I'll think about lunch."],
 ["Don't mess up, don't mess up!","See it. Do it.","Don't don't don't!","I'll mess up on purpose."],
 ["Let someone else take the shot.","I want the ball.","Yes please!","Give it to the ref."],
 ["Shaky hands! You can't play!","Shake it out. Routine time.","I can't play.","Shakier!"]]},
hotdog:{n:"The Hot Dog",e:"🌭",c:"CLASS",hp:6,intro:"I'm the GREATEST! Watch me dance!",ouch:["My mustard!","Hey! I was showing off!","Rude!","Not the bun!"],out:"Wait. Being humble gets you MORE fans? I need to rethink everything… 🌭",
 t:[["You scored! Dance on their logo!","Ball to the ref. High-five my team.","Dance party!","Backflip on their bench!"],
 ["Tell them they stink!","'Good game.' That's it.","'You stink!'","I'll sing it."],
 ["You're the best. Skip the handshake!","The best players shake every hand.","Too cool for that.","I only shake my own hand."],
 ["Brag about your stats!","My team got me those.","I'm amazing!","I'll make a poster of me."],
 ["Winning by 20? Show off!","Play hard. Play classy.","Trick shots only!","Play blindfolded!"],
 ["Stare him down after the strikeout!","Act like I've been there.","Stare for an hour.","Flex!"],
 ["Trophies are for showing off!","Trophies are for teams.","Look at MEEE!","I'll wear it as a hat."]]},
heckler:{n:"The Heckler",e:"📢",c:"VOICE",hp:8,intro:"HEY, ROOKIE! YOU STINK! Everybody says so!",ouch:["Hey… that's not how this works!","Why aren't you sad?!","Quit ignoring me!","LOUDER? I can't go louder!"],out:"I've got nothing left to say. You don't even listen to me anymore… 💨",
 t:[["You STINK!","I'm still learning. Watch me grow.","I do stink.","No, YOU stink!"],
 ["Just QUIT already!","Not a chance. Next play.","Okay. I quit.","I quit twice."],
 ["You'll never be a pro!","I'll do the work and find out.","Probably not.","I already am one."],
 ["Everyone's laughing at you!","They forgot already. So did I.","I'm never coming back.","I'll laugh louder."],
 ["Mistakes mean you're BAD!","Mistakes mean I'm trying.","I'm bad.","I never make mistakes."],
 ["Your coach thinks you're terrible!","My coach is making me better.","He does…","My coach is terrible."],
 ["It's NOT FAIR!","Fair or not, I control me.","SO not fair!","I'm telling!"],
 ["You only win when you're perfect!","Nobody's perfect. I reset fast.","I must be perfect.","I am perfect."],
 ["Your teammates think you're the worst!","We pick each other up.","They do…","They're the worst."],
 ["Don't even try the hard stuff!","Hard is how I get better.","Good plan.","Easy stuff forever."]]}
};
for(const k in BOSSES) BOSSES[k].id=k;

/* pro secrets (shown once, right before the skill is practiced) */
const TIPS={
flush:{e:"🚽",h:"Flush it",p:"Bad play? Don't carry it around. Flush it and play the next one.",g:"A college team kept a tiny toilet in their dugout to flush bad plays. They won it all."},
bush:{e:"🌵",h:"Bush league",p:"That's baseball talk for a weak move pros don't do. Like throwing your bat.",g:"See a bush-league move? Call it out."},
poker:{e:"😐",h:"Poker face",p:"Never show them you're rattled. Chin up. Chest out. Same face after a good play or a bad one.",g:"Your body talks. Make it say: I'm fine."},
breathe:{e:"🌬️",h:"The reset",p:"Rattled? Step off. Breathe in slow. Breathe out slow. Then go.",g:"Pitchers do it before big pitches. Watch for it on TV."},
onepitch:{e:"1️⃣",h:"One pitch at a time",p:"Don't play the whole game in your head. Just win THIS pitch.",g:"Then the next one. Then the next one."},
mound:{e:"🧢",h:"Mound visit",p:"When Coach walks out: eyes up, listen, 'Yes, Coach.' He's there to help.",g:"A visit means Coach believes in you."},
yet:{e:"⏳",h:"The word 'yet'",p:"'I can't do it' turns into 'I can't do it YET.' Tiny word. Huge power.",g:"Every pro was bad at it first."},
reps:{e:"🔁",h:"Daily reps",p:"A few minutes of drills EVERY day beats one giant practice. Pros never skip their homework.",g:"Your coach's drills are the secret sauce."},
weird:{e:"🌀",h:"New feels weird",p:"A new grip or a new motion feels worse before it feels better. That's your body learning.",g:"Weird today. Automatic next month."},
team:{e:"🤝",h:"'I got you'",p:"When a teammate messes up, pick him up. Next time, he picks you up.",g:"Three words. Best teammate ever."},
effort:{e:"💨",h:"Hustle",p:"Hustle never has a bad day. It takes zero talent. It's all up to you.",g:"Hustle never slumps."},
coach:{e:"👂",h:"Be coachable",p:"Coaches correct the players they believe in. Eyes up. 'Yes, Coach.' Then try it.",g:"Coachable players pass everybody."},
control:{e:"🎛️",h:"Control what you can",p:"Refs, weather, bad hops: not yours. Effort and attitude: ALL yours.",g:"Spend your energy on your stuff."},
thumb:{e:"👍",h:"Thumb, not finger",p:"Before you point a finger at anybody, point a thumb at you. 'What can I do better?'",g:"No excuses. Just answers."},
gamer:{e:"🎮",h:"No rage quits",p:"Pro gamers lose too. They pause, breathe, and finish the game.",g:"Mad thumbs make bad plays."},
gg:{e:"👋",h:"GG",p:"It means 'good game.' Win or lose, pros say it every time.",g:"Two letters. Tons of respect."},
clutch:{e:"🦋",h:"Butterflies",p:"Nervous? That's your body getting READY. Every single pro feels it.",g:"Butterflies mean it matters. Good."},
voice:{e:"🗣️",h:"Your inner coach",p:"Talk to yourself the way you'd talk to a teammate. You'd never tell HIM 'you stink.'",g:"Be your own best teammate."},
mirror:{e:"🪞",h:"One play isn't you",p:"You MADE an error. You are not an error. Big difference.",g:"Good players have bad plays. All of them."},
class:{e:"🏅",h:"Class",p:"Win or lose: head up, shake hands, 'good game.' That's how champions do it.",g:"Class is cool. Always."},
been:{e:"😎",h:"Been there before",p:"Big play? Act like you've done it a hundred times. Score, smile, back to work.",g:"Let your game do the talking."},
sad:{e:"💧",h:"It's okay to be sad",p:"Tough loss? Feel it. That means you care. Then flush it and get back to work.",g:"Even pros cry sometimes. Then they reset."}
};

/* the path. k: L lesson, C clutch game, G legend card, B boss, X chest */
const PATH=[
{id:"u1",t:"Rookie Camp",s:"Every legend starts here",e:"⚾",col:"#2f9e44",n:[
 {k:"L",t:"Flush It",i:"🚽",c:["NEXT"],mix:"first",pre:["tip:flush","flush"]},
 {k:"L",t:"Next Play",i:"⏭️",c:["NEXT"],mix:"a",pre:["tip:bush"]},
 {k:"C",t:"First Bullpen",i:"⚾",sp:"b",lv:0,tut:1},
 {k:"L",t:"Poker Face",i:"😐",c:["RESET","NEXT"],mix:"b",pre:["tip:poker"]},
 {k:"G",t:"Legend Card",i:"🃏",card:"ryan",c:["NEXT"]},
 {k:"B",t:"The Meltdown",i:"🌋",boss:"melt"}]},
{id:"u2",t:"The Bullpen",s:"Pitchers' secrets",e:"🧢",col:"#1c7ed6",n:[
 {k:"L",t:"The Reset",i:"🌬️",c:["RESET"],mix:"a",pre:["tip:breathe","breathe"]},
 {k:"L",t:"Attack the Zone",i:"⚾",c:["CONTROL","NEXT"],mix:"iq",sp:"b"},
 {k:"L",t:"One Pitch",i:"1️⃣",c:["CLUTCH","NEXT"],mix:"b",pre:["tip:onepitch"],sp:"b"},
 {k:"C",t:"Full Count",i:"⚾",sp:"b",lv:1},
 {k:"L",t:"Mound Visit",i:"🧢",c:["COACH","TEAM"],mix:"c",pre:["tip:mound"],sp:"b"},
 {k:"X",t:"Bonus Chest",i:"🎁"},
 {k:"B",t:"Doubt",i:"👻",boss:"doubt"}]},
{id:"u3",t:"The Lab",s:"Where pros get built",e:"🔬",col:"#7048e8",n:[
 {k:"L",t:"Not Yet",i:"⏳",c:["YET"],mix:"a",pre:["tip:yet"]},
 {k:"L",t:"Homework Hero",i:"📋",c:["REPS"],mix:"b",pre:["tip:reps"],sp:"b"},
 {k:"L",t:"Boring Is Building",i:"🧱",c:["REPS","YET"],mix:"c"},
 {k:"G",t:"Legend Card",i:"🃏",card:"ohtani",c:["REPS"]},
 {k:"L",t:"New Feels Weird",i:"🌀",c:["COACH","YET"],mix:"a",pre:["tip:weird"]},
 {k:"C",t:"Move the Chains",i:"🏈",sp:"f",lv:1},
 {k:"B",t:"Couch Potato",i:"🥔",boss:"couch"}]},
{id:"u4",t:"Locker Room",s:"Teammates win rings",e:"🤝",col:"#e8590c",n:[
 {k:"L",t:"I Got You",i:"🤝",c:["TEAM"],mix:"a",pre:["tip:team"]},
 {k:"L",t:"Bench Mob",i:"📣",c:["TEAM","EFFORT"],mix:"b"},
 {k:"L",t:"Hustle",i:"💨",c:["EFFORT"],mix:"c",pre:["tip:effort"]},
 {k:"G",t:"Legend Card",i:"🃏",card:"hurts",c:["TEAM"]},
 {k:"L",t:"Share the Rock",i:"🏀",c:["TEAM"],mix:"a",sp:"k"},
 {k:"C",t:"Free Throws",i:"🏀",sp:"k",lv:2},
 {k:"B",t:"The Blamer",i:"👉",boss:"blame"}]},
{id:"u5",t:"Film Room",s:"Coachable is unstoppable",e:"🎬",col:"#0c8599",n:[
 {k:"L",t:"Yes, Coach",i:"👂",c:["COACH"],mix:"a",pre:["tip:coach"]},
 {k:"L",t:"Control Panel",i:"🎛️",c:["CONTROL"],mix:"b",pre:["tip:control"]},
 {k:"L",t:"Blue's Call",i:"⚖️",c:["CONTROL","RESET"],mix:"c"},
 {k:"G",t:"Legend Card",i:"🃏",card:"koufax",c:["COACH"]},
 {k:"L",t:"No Excuses",i:"👍",c:["CONTROL","COACH"],mix:"a",pre:["tip:thumb"]},
 {k:"C",t:"Shootout",i:"⚽",sp:"s",lv:2},
 {k:"B",t:"Excuse Machine",i:"🤖",boss:"excuse"}]},
{id:"u6",t:"Controller Clutch",s:"Pro gamers stay cool",e:"🎮",col:"#c2255c",n:[
 {k:"L",t:"No Rage Quits",i:"🎮",c:["GAMER"],mix:"a",pre:["tip:gamer"]},
 {k:"L",t:"Lag Happens",i:"📶",c:["GAMER","CONTROL"],mix:"b"},
 {k:"L",t:"Down 21",i:"📉",c:["GAMER","NEXT"],mix:"c",sp:"f"},
 {k:"G",t:"Legend Card",i:"🃏",card:"mahomes",c:["NEXT"]},
 {k:"L",t:"GG",i:"👋",c:["GAMER","CLASS"],mix:"a",pre:["tip:gg"]},
 {k:"C",t:"Two-Minute Drill",i:"🏈",sp:"f",lv:3},
 {k:"B",t:"Glitch",i:"👾",boss:"glitch"}]},
{id:"u7",t:"Clutch Time",s:"Big moment, calm mind",e:"⏱️",col:"#e03131",n:[
 {k:"L",t:"Butterflies",i:"🦋",c:["CLUTCH"],mix:"a",pre:["tip:clutch"]},
 {k:"L",t:"Want the Ball",i:"🙋",c:["CLUTCH"],mix:"b"},
 {k:"L",t:"Inner Coach",i:"🗣️",c:["VOICE"],mix:"c",pre:["tip:voice"]},
 {k:"G",t:"Legend Card",i:"🃏",card:"jordan",c:["VOICE"]},
 {k:"L",t:"One Play Isn't You",i:"🪞",c:["VOICE"],mix:"a",pre:["tip:mirror"]},
 {k:"C",t:"Close It Out",i:"⚾",sp:"b",lv:4},
 {k:"B",t:"The Jitters",i:"😰",boss:"jitters"}]},
{id:"u8",t:"Champions",s:"Win and lose like a pro",e:"🏆",col:"#f08c00",n:[
 {k:"L",t:"Handshake Line",i:"👋",c:["CLASS"],mix:"a",pre:["tip:class"]},
 {k:"L",t:"Been There",i:"😎",c:["CLASS"],mix:"b",pre:["tip:been"]},
 {k:"L",t:"Tough Loss",i:"💔",c:["CLASS","VOICE"],mix:"c",pre:["tip:sad"]},
 {k:"G",t:"Legend Card",i:"🃏",card:"jackie",c:["CLASS"]},
 {k:"L",t:"Captain",i:"🎖️",c:["TEAM","CLASS","EFFORT"],mix:"a"},
 {k:"X",t:"Bonus Chest",i:"🎁"},
 {k:"B",t:"The Hot Dog",i:"🌭",boss:"hotdog"}]},
{id:"u9",t:"The Show",s:"You made it. Now prove it.",e:"🏟️",col:"#364fc7",n:[
 {k:"L",t:"Game 1",i:"🏟️",c:null,mix:"mixed"},
 {k:"L",t:"Game 2",i:"🏟️",c:null,mix:"mixed"},
 {k:"C",t:"All-Star Skills",i:"⭐",sp:"k",lv:4},
 {k:"L",t:"Game 3",i:"🏟️",c:null,mix:"mixed"},
 {k:"L",t:"Game 4",i:"🏟️",c:null,mix:"mixed"},
 {k:"B",t:"The Heckler",i:"📢",boss:"heckler"}]}
];
PATH.forEach(u=>u.n.forEach((n,i)=>n.id=u.id+"-"+i));
const BOSSORDER=["melt","doubt","couch","blame","excuse","glitch","jitters","hotdog","heckler"];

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

const PRAISE=["Pro move!","That's it!","Big league!","Money!","Nailed it!","Smart read!","Locked in!","That's the stuff!"];
const NOTYET=["Not quite.","Close one.","Good try.","Missed that one."];
const FLUSHED=["Gone. Next play!","Flushed. Lock in!","Bye-bye, bad play!","So what? Next one!"];
const COACHSAY=["Let's get some reps.","Ready to work?","One lesson. Let's go.","Pros show up every day.","Bullpen's open.","New day, new reps."];
const RES={cb:["{n} comebacks. That's what pros do.","You missed, flushed it, and came back. Pro."],
 clean:["Clean game. You were locked in.","Sharp from the first pitch."],
 grind:["Tough one, and you finished it. That's the stuff.","Hard game. You stayed in it. Respect."],
 ok:["Good work. Reps like that add up.","Solid. Stack another one tomorrow."]};

const TIERS=["Rookie Ball","Single-A","Double-A","Triple-A","The Show","All-Star League","Hall of Fame League"];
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
 endless:{e:"⚾",t:n=>`Score ${n} in Extra Innings`,g:[8,12,18],m:1},
 gg:{e:"🤝",t:()=>"Send a GG in the League",g:[1,1,1]},
 story:{e:"📖",t:n=>`Read ${n} card stor${n>1?"ies":"y"}`,g:[1,2,3]},
 rip:{e:"🃏",t:n=>`Rip ${n} pack${n>1?"s":""}`,g:[1,1,2]}
};
const BADGES=[
 {id:"first",e:"🎬",n:"First Rep",d:"Finish your first lesson",f:s=>s.st.lessons>=1},
 {id:"cb10",e:"⚡",n:"Comeback Kid",d:"Make 10 comebacks",f:s=>s.st.cb>=10},
 {id:"cb50",e:"🌟",n:"Comeback King",d:"Make 50 comebacks",f:s=>s.st.cb>=50},
 {id:"cb200",e:"👑",n:"Comeback Legend",d:"Make 200 comebacks",f:s=>s.st.cb>=200},
 {id:"fl25",e:"🚽",n:"Good Flusher",d:"Flush 25 bad plays",f:s=>s.st.flush>=25},
 {id:"fl100",e:"🪠",n:"Master Plumber",d:"Flush 100 bad plays",f:s=>s.st.flush>=100},
 {id:"br20",e:"🧊",n:"Ice Water",d:"Take 20 reset breaths",f:s=>s.st.breath>=20},
 {id:"br100",e:"🥶",n:"Ice in the Veins",d:"Take 100 reset breaths",f:s=>s.st.breath>=100},
 {id:"st3",e:"🔥",n:"Heating Up",d:"3-day streak",f:s=>s.streak.best>=3},
 {id:"st7",e:"☄️",n:"On Fire",d:"7-day streak",f:s=>s.streak.best>=7},
 {id:"st30",e:"🌋",n:"Unstoppable",d:"30-day streak",f:s=>s.streak.best>=30},
 {id:"real5",e:"📋",n:"Homework Hero",d:"5 days of real drills",f:s=>s.st.real>=5},
 {id:"real20",e:"🦾",n:"Iron Arm",d:"20 days of real drills",f:s=>s.st.real>=20},
 {id:"real50",e:"🏛️",n:"Built Different",d:"50 days of real drills",f:s=>s.st.real>=50},
 {id:"boss1",e:"🥊",n:"Boss Beater",d:"Beat a boss",f:s=>s.st.boss>=1},
 {id:"boss5",e:"🛡️",n:"Boss Hunter",d:"Beat 5 bosses",f:s=>s.st.boss>=5},
 {id:"hof",e:"🏆",n:"Hall of Famer",d:"Beat The Heckler",f:s=>!!s.bossWon.heckler},
 {id:"ace",e:"🎯",n:"Ace",d:"Win all 3 rounds of an Arcade game",f:s=>s.st.aces>=1},
 {id:"build20",e:"🧱",n:"Builder",d:"Place 20 blocks in your park",f:s=>(s.park||[]).filter(x=>x).length>=20},
 {id:"build60",e:"🏟️",n:"Stadium Boss",d:"Place 60 blocks in your park",f:s=>(s.park||[]).filter(x=>x).length>=60},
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
 {id:"end25",e:"⚾",n:"Extra Innings Star",d:"Score 25 in Extra Innings",f:s=>s.st.endless>=25},
 {id:"promo",e:"📈",n:"Called Up",d:"Get promoted in the League",f:s=>s.st.promos>=1},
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
 {id:"fx:money",e:"💸",n:"Money Rain",d:"Win celebration",p:120},
 {id:"fx:bolt",e:"⚡",n:"Lightning",d:"Win celebration",p:120},
 {id:"fx:goat",e:"🐐",n:"Goat Storm",d:"Win celebration",p:200}
];
const FXSET={confetti:null,fire:["🎆","✨","🎇"],money:["💸","💵","💎"],bolt:["⚡","🌩️","✨"],goat:["🐐","🐐","⭐"]};

/* building blocks for My Park: [id, emoji, name, price in gems] */
const BLOCKS=[
 ["dirt","","Infield dirt",2],["chalk","","Chalk line",2],["base","","Base",4],["mound","","Pitcher's mound",5],
 ["fence","","Fence",2],["seats","💺","Seats",4],["bench","🪑","Dugout bench",5],["plank","","Wood deck",3],
 ["stone","","Stone path",2],["sand","","Sand",2],["water","","Water",3],["tree","🌳","Tree",4],
 ["flag","🚩","Flag",5],["fan","🙌","Fans",6],["light","💡","Stadium light",10],["snack","🌭","Snack stand",15],
 ["goal","🥅","Soccer goal",12],["hoop","🏀","Hoop",12],["post","🏈","End zone",12],["board","📟","Scoreboard",25],
 ["tv","📺","Jumbotron",40],["fire","🎆","Fireworks",30],["gold","","Gold block",40],["trophy","🏆","Trophy",60],["goat","🐐","Coach G statue",80]
];
const BLK={};BLOCKS.forEach(b=>BLK[b[0]]={id:b[0],e:b[1],n:b[2],p:b[3]});
const LOOTC=["dirt","dirt","chalk","fence","fence","seats","seats","tree","stone","sand","plank","water","bench","flag","fan"];
const LOOTR=["light","snack","goal","hoop","post","board","fire","tv"];
