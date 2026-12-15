'use strict';
// The lab checks each subroutine with known-good dependencies. The whole
// project mode always uses the student's own definitions, including dependencies.
const prelude=`# Five Rounds | GCSE Python programming project
# Fictional club codes only. Do not use real credentials.
import random

PLAYERS = [["NOVA", "0421"], ["PIP", "2085"], ["JET", "3150"]]
`;
const work=[];
const test=(label,call,expected,setup={})=>({label,call,expected,...setup});
function task(signature,goal,body,cases,starter='    pass',deps=''){
  const header='def '+signature+':\n';
  work.push({id:work.length+1,signature,goal,model:header+body,starter:header+starter,tests:cases,deps});
}
task('heading(number)','Return a heading for the current round, for example "Round 2 of 5". The caller will print it. Use the number supplied.',
'    return "Round " + str(number) + " of 5"',
[2,1,5,4].map(n=>test('Round '+n,'heading('+n+')','Round '+n+' of 5')));
task('clean_name(text)','Remove spaces from the ends of an alias and convert it to upper case. Preserve spaces inside it. Return a string.',
'    return text.strip().upper()',
['  nova ','piP',' JET','   ','blue fox',' z3 '].map(s=>test('Alias '+JSON.stringify(s),'clean_name('+JSON.stringify(s)+')',s.trim().toUpperCase())));
task('authorised(name, pin, players)','Search the list of [alias, PIN] pairs. Return True only if both strings match the same row. Names arrive in upper case. Keep leading zeroes.',
`    for row in players:
        if row[0] == name and row[1] == pin:
            return True
    return False`,[
test('Valid pair','authorised("NOVA","0421",PLAYERS)',true),
test('Missing zero','authorised("NOVA","421",PLAYERS)',false),
test('Two different rows','authorised("NOVA","2085",PLAYERS)',false),
test('Last record','authorised("JET","3150",PLAYERS)',true),
test('No records','authorised("PIP","2085",[])',false),
test('Another club','authorised("ADA","0001",[["ZED","1234"],["ADA","0001"]])',true)
], '    # Each row contains an alias and a four-character PIN.\n    pass','PLAYERS is a list of [name, pin] records. Your function must also accept a different list.');
task('login(taken)','Use input() for an alias and then a PIN on every attempt. Clean the name and check the pair against PLAYERS. Repeat until the player is authorised and different from taken. Return the cleaned name. An empty taken means no player has signed in yet.',
`    while True:
        name = clean_name(input("Alias: "))
        pin = input("Club PIN: ")
        if name != taken and authorised(name, pin, PLAYERS):
            return name
        print("Try another pair.")`,[
test('Clean an alias','login("")','NOVA',{inputs:[' nova ','0421']}),
test('Retry a wrong PIN','login("")','PIP',{inputs:['JET','1234','pip','2085']}),
test('Reject the same player','login("NOVA")','JET',{inputs:['NOVA','0421','jet','3150']}),
test('Blank and unknown','login("JET")','NOVA',{inputs:['','','A','0000','NOVA','0421']})
],'    # Ask for both values even if the alias is blank.\n    pass','Use clean_name(text), authorised(name, pin, PLAYERS) and the supplied PLAYERS list.');
task('roll()','Use Python’s random module to return one integer from 1 to 6 inclusive. A new call must make a new draw. The marker samples several seeded sequences.',
'    return random.randint(1, 6)',
[19,31,207].map(seed=>test('60 throws · seed '+seed,'[roll() for i in range(60)]',null,{seed,sample:true})),
'    # random is already imported.\n    pass','import random is included at the top of the project.');
task('adjusted(a, b)','Return the points from the first two dice. Add their faces. For an even sum add 10, otherwise subtract 5. Return the signed change, even when negative. Leave doubles and the running total to the next function.',
`    total = a + b
    if total % 2 == 0:
        return total + 10
    return total - 5`,[
test('Even','adjusted(2,4)',16),test('Odd','adjusted(3,4)',2),test('Negative change','adjusted(1,2)',-2),test('Zero change','adjusted(2,3)',0),test('Largest pair','adjusted(6,6)',22),test('Smallest pair','adjusted(1,1)',12)
]);
task('new_total(score, a, b, extra)','Apply adjusted(a, b) to the existing score. Add extra once if the original two faces match. Ignore it otherwise. Return the new total with a minimum of zero.',
`    total = score + adjusted(a, b)
    if a == b:
        total += extra
    return max(0, total)`,[
test('Starting at zero','new_total(0,1,2,0)',0),test('Below zero','new_total(1,2,1,0)',0),
test('Lose two','new_total(8,1,2,0)',6),test('Double with bonus','new_total(5,3,3,4)',25),
test('Ignore stray bonus','new_total(3,1,3,6)',17),test('Largest gain','new_total(10,6,6,6)',38)
],'    points = adjusted(a, b)\n    pass','adjusted(a, b) returns a signed integer before any bonus.');
task('take_turn(score)','Call roll() twice. On a double only, call it once more. Return [first, second, extra, updated_score]. Put 0 in the extra position when there is no bonus. Use new_total to update the score.',
`    a = roll()
    b = roll()
    extra = 0
    if a == b:
        extra = roll()
    return [a, b, extra, new_total(score, a, b, extra)]`,[
test('Ordinary throw','take_turn(5)',[2,4,0,21],{rolls:[2,4]}),
test('Double','take_turn(0)',[1,1,5,17],{rolls:[1,1,5]}),
test('Three matching faces','take_turn(4)',[6,6,6,32],{rolls:[6,6,6]}),
test('Zero floor','take_turn(0)',[2,1,0,0],{rolls:[2,1]})
],'    a = roll()\n    b = roll()\n    pass','roll() returns one face. new_total(score, a, b, extra) returns the updated score.');
task('report(name, old, turn)','Return a single line in this exact format, including spaces. For NOVA, an old score of 5 and [2, 4, 0, 21] return "NOVA | 2 4 0 | change 16 | total 21". Use the actual change after applying the zero floor.',
`    a, b, extra, total = turn
    change = total - old
    return f"{name} | {a} {b} {extra} | change {change} | total {total}"`,[
test('Gain','report("NOVA",5,[2,4,0,21])','NOVA | 2 4 0 | change 16 | total 21'),
test('Loss','report("PIP",7,[1,2,0,5])','PIP | 1 2 0 | change -2 | total 5'),
test('Clamped','report("JET",1,[2,1,0,0])','JET | 2 1 0 | change -1 | total 0'),
test('Double','report("JET",6,[4,4,3,27])','JET | 4 4 3 | change 21 | total 27')
],'    a, b, extra, total = turn\n    pass','The turn list is [first, second, bonus or 0, new score].');
task('play_round(names, scores)','Process both players in order. Use input() once per player to pause for their roll. Call take_turn, print one report line and update that player’s total. Return the two totals as a list.',
`    for i in range(2):
        input(names[i] + " · press Enter to roll ")
        turn = take_turn(scores[i])
        print(report(names[i], scores[i], turn))
        scores[i] = turn[3]
    return scores`,[
test('One double','play_round(["NOVA","PIP"],[0,0])',[16,17],{inputs:['',''],rolls:[2,4,1,1,5],lines:['NOVA | 2 4 0 | change 16 | total 16','PIP | 1 1 5 | change 17 | total 17']}),
test('Keep separate totals','play_round(["PIP","JET"],[1,10])',[0,14],{inputs:['',''],rolls:[1,2,3,6],lines:['PIP | 1 2 0 | change -1 | total 0','JET | 3 6 0 | change 4 | total 14']}),
test('Two doubles','play_round(["JET","NOVA"],[5,3])',[22,31],{inputs:['',''],rolls:[3,3,1,6,6,6],lines:['JET | 3 3 1 | change 17 | total 22','NOVA | 6 6 6 | change 28 | total 31']})
],'    for i in range(2):\n        # Pause, roll, report, update.\n        pass\n    return scores','take_turn(score) returns four integers. report(name, old, turn) returns the line to print.');
const five=dice=>Array.from({length:5},()=>dice).flat();
const pauses=Array(10).fill('');
const heads=[1,2,3,4,5].map(n=>'Round '+n+' of 5');
task('match(names)','Start both players at zero. Run exactly five rounds. Print heading(number) before each round, keep the returned scores and return the two final scores. Leave any tie for decide().',
`    scores = [0, 0]
    for number in range(1, 6):
        print(heading(number))
        scores = play_round(names, scores)
    return scores`,[
test('Five normal rounds','match(["NOVA","PIP"])',[80,10],{inputs:pauses,rolls:five([2,4,3,4]),lines:heads}),
test('Five tied rounds','match(["PIP","JET"])',[0,0],{inputs:pauses,rolls:five([1,2,2,1]),lines:heads}),
test('Doubles every round','match(["JET","NOVA"])',[140,65],{inputs:pauses,rolls:five([6,6,6,1,1,1]),lines:heads})
],'    scores = [0, 0]\n    pass','heading(number) supplies text. play_round(names, scores) handles both pauses and returns updated scores.');
task('decide(scores)','Return the index of the winner, 0 for the first player or 1 for the second. If tied, call roll() once per player, repeating the pair until unequal. Do not change the five-round scores. A tie-break has no bonus or pause.',
`    a, b = scores
    while a == b:
        a = roll()
        b = roll()
        print("Tie-break", a, b)
    if a > b:
        return 0
    return 1`,[
test('Player one ahead','decide([70,65])',0,{rolls:[]}),test('Player two ahead','decide([9,15])',1,{rolls:[]}),
test('One tie-break','decide([50,50])',0,{rolls:[6,1]}),test('Repeated draws','decide([0,0])',1,{rolls:[1,1,6,6,2,3]})
],'    a, b = scores\n    pass','Call roll() once for each tie-break die. Both returned indices refer to the original list.');
task('save_win(name, score)','Append a line to scores.txt containing the winner’s alias, a comma and the score. End the line with a newline. Keep earlier results and close the file. This procedure does not need a return value.',
String.raw`    with open("scores.txt", "a") as file:
        file.write(name + "," + str(score) + "\n")`,[
test('Create a file','save_win("JET",23)',null,{file:null,outfile:'JET,23\n'}),
test('Append a record','save_win("PIP",0)',null,{file:'NOVA,12\n',outfile:'NOVA,12\nPIP,0\n'}),
test('Keep a high score','save_win("NOVA",140)',null,{file:'PIP,100\nJET,104\n',outfile:'PIP,100\nJET,104\nNOVA,140\n'})
],'    # Use the exact filename scores.txt\n    pass','In the browser, each test gets a temporary file. Only finished games change your saved scores.');
const validRows=[test('One record','parse_row("PIP,12\\n")',['PIP',12]),test('Zero points','parse_row("NOVA,0")',['NOVA',0]),test('Highest possible','parse_row("JET,140")',['JET',140])];
task('parse_row(line)','Convert one well-formed line such as "PIP,12" to ["PIP", 12]. Remove the newline and convert the score to an integer. We will harden this function in hour 19.',
`    parts = line.strip().split(",")
    return [parts[0], int(parts[1])]`,validRows);
task('read_scores()','Read scores.txt in file order. Use parse_row on each non-empty line and keep each returned record unless it is None. Return a list of records. A missing or empty file means an empty list.',
`    rows = []
    try:
        with open("scores.txt", "r") as file:
            for line in file:
                if line.strip():
                    row = parse_row(line)
                    if row is not None:
                        rows.append(row)
    except OSError:
        return []
    return rows`,[
test('Several results','read_scores()',[['NOVA',21],['PIP',8],['NOVA',79]],{file:'NOVA,21\nPIP,8\nNOVA,79\n'}),
test('Empty file','read_scores()',[],{file:''}),test('No file yet','read_scores()',[],{file:null}),
test('Skip blank lines','read_scores()',[['JET',50]],{file:'\nJET,50\n\n'})
],'    rows = []\n    # Open the file inside a try block.\n    pass','parse_row(line) returns [name, integer score]. A future version can also return None.');
const ranks=[['PIP',8],['JET',100],['NOVA',95],['JET',13],['NOVA',100],['PIP',9],['JET',0]];
task('top_five(rows)','Return up to five winning records in descending numeric score order. Keep earlier records first when scores tie. Each win counts separately. Start with a bubble sort, or use a stable sort and explain your choice.',
`    board = rows[:]
    for end in range(len(board) - 1, 0, -1):
        for i in range(end):
            if board[i][1] < board[i + 1][1]:
                board[i], board[i + 1] = board[i + 1], board[i]
    return board[:5]`,[
test('More than five','top_five('+JSON.stringify(ranks)+')',[['JET',100],['NOVA',100],['NOVA',95],['JET',13],['PIP',9]]),
test('Empty list','top_five([])',[]),test('Under five','top_five([["A",9],["B",11]])',[['B',11],['A',9]]),
test('Stable ties','top_five([["A",5],["Z",5],["B",5]])',[['A',5],['Z',5],['B',5]])
],'    board = rows[:]\n    pass','Each row is [alias, integer score]. Index 1 contains the score. No file operations are needed.');
task('leaderboard(rows)','Use top_five(rows). For each result print the rank starting at 1, alias and points separated by single spaces, one record per line. For an empty list print "No wins yet". Do not print a heading.',
`    best = top_five(rows)
    if not best:
        print("No wins yet")
    for i in range(len(best)):
        print(i + 1, best[i][0], best[i][1])`,[
test('Empty board','leaderboard([])',null,{stdout:'No wins yet'}),
test('Two rows','leaderboard([["PIP",9],["JET",12]])',null,{stdout:'1 JET 12\n2 PIP 9'}),
test('Five places','leaderboard('+JSON.stringify(ranks)+')',null,{stdout:'1 JET 100\n2 NOVA 100\n3 NOVA 95\n4 JET 13\n5 PIP 9'})
],'    best = top_five(rows)\n    pass','top_five(rows) returns ordered records. Print the display rank, not the list index.');
const normal={inputs:['NOVA','0421','PIP','2085',...pauses],rolls:five([2,4,3,4]),file:'JET,92\n',outfile:'JET,92\nNOVA,80\n',lines:[...heads,'Winner NOVA 80','1 JET 92','2 NOVA 80']};
const tied={inputs:[' pip ','2085','jet','3150',...pauses],rolls:[...five([2,4,4,2]),4,4,1,6],file:null,outfile:'JET,80\n',lines:[...heads,'Winner JET 80','1 JET 80']};
task('main()','Join the parts. Sign in two different players, play a match and decide the winner. Print "Winner NOVA 80" for a win by NOVA with 80 points. Save the original winning total, read the file and display the updated leaderboard. Let the lab call main().',
`    first = login("")
    second = login(first)
    names = [first, second]
    scores = match(names)
    index = decide(scores)
    print("Winner", names[index], scores[index])
    save_win(names[index], scores[index])
    leaderboard(read_scores())`,[
test('Existing leaderboard','main()',null,normal),test('Tie-break and new file','main()',null,tied),
test('Repeated alias and wrong PIN','main()',null,{...normal,inputs:['JET','0000','NOVA','0421','NOVA','0421','PIP','2085',...pauses]})
],'    # Sign in, play, choose, save and display.\n    pass','login(taken), match(names), decide(scores), save_win(name, score), read_scores() and leaderboard(rows) are available.');
task('parse_row(line)','Replace the parser from hour 14. Accept exactly two comma-separated fields. After removing outer whitespace from the line, require a non-empty upper-case alias containing letters only and a digits-only integer from 0 to 140. Return None for a damaged record. Keep valid output unchanged.',
`    parts = line.strip().split(",")
    if len(parts) != 2:
        return None
    name, text = parts
    if not name.isalpha() or name != name.upper():
        return None
    if not text.isdigit():
        return None
    score = int(text)
    if score > 140:
        return None
    return [name, score]`,[
...validRows,...['','NOVA','JET,','PIP,x','JET,-1','JET,141','PIP,2,8',',10','pip,4','P3,10'].map(x=>test('Reject '+JSON.stringify(x),'parse_row('+JSON.stringify(x)+')',null))
],work[13].model.split('\n').slice(1).join('\n'),'This revision replaces the previous parser when you finish it. Each die can score at most 6, so five perfect turns score 140.');
task('session()','Start one game with main(). Ask "Play again?" using input(). Accept y or n, ignoring spaces and case. Ask again after an invalid response without starting a new game. A y starts a fresh game with new logins and retained scores. An n ends the session. Finish by testing your own complete project.',
`    again = "y"
    while again == "y":
        main()
        again = ""
        while again not in ["y", "n"]:
            again = input("Play again? y/n ").strip().lower()`,[
test('Finish after one game','session()',null,{...normal,inputs:[...normal.inputs,'n']}),
test('Invalid answer, then stop','session()',null,{...tied,inputs:[...tied.inputs,'maybe',' N ']}),
test('Two games, same file','session()',null,{inputs:[...normal.inputs,' Y ',...tied.inputs,'n'],rolls:[...normal.rolls,...tied.rolls],file:'JET,92\n',outfile:'JET,92\nNOVA,80\nJET,80\n',lines:[...normal.lines,...heads,'Winner JET 80','3 JET 80']})
],'    # main() runs one complete game.\n    pass','main() handles one game. Scores start from zero in each match. Keep scores.txt between games.');


function projectSource(parts,entry='session()'){
  // Keep the original parser for early testing. Replace it only at refinement.
  const definitions=parts.filter((code,i)=>code&&!(i===13&&parts[18]));
  return prelude+'\n'+definitions.join('\n\n')+'\n\n'+(entry?`if __name__ == "__main__":\n    ${entry}\n`:'');
}
function isolated(item,draft){
  const parts=work.slice(0,item.id-1).map(x=>x.model);
  parts.push(draft);
  return projectSource(parts,'');
}
function checkCase(c,out){
  const expected=[], problems=[];
  if(c.sample){
    expected.push('60 throws in 1 to 6 with at least three distinct faces');
    if(!Array.isArray(out.value)||out.value.length!==60||out.value.some(x=>!Number.isInteger(x)||x<1||x>6)||new Set(out.value).size<3)
      problems.push('Check the range and variation. Return an integer on each call.');
  }else if(c.expected!==null){
    expected.push(pyValue(c.expected));
    if(JSON.stringify(c.expected)!==JSON.stringify(out.value))problems.push('Check the return value and its data type.');
  }else if(!c.stdout&&!c.lines&&!c.outfile){
    expected.push('None');
    if(out.value!==null)problems.push('A damaged row should return None.');
  }
  if(c.stdout!=null){
    expected.push(c.stdout);
    if(out.log.trim()!==c.stdout)problems.push('Check the order, spacing and number of lines printed.');
  }
  if(c.lines){
    expected.push(c.lines.join('\n'));
    const lines=out.log.trim().split('\n').map(x=>x.trim());
    let i=0;
    for(const line of lines)if(line===c.lines[i])i++;
    if(i<c.lines.length)problems.push('Missing or out of order: '+c.lines[i]);
  }
  if(c.outfile!==undefined){
    expected.push('scores.txt\n'+c.outfile);
    if(out.file!==c.outfile)problems.push('Check the file contents, including commas, line endings and previous results.');
  }
  if(c.rolls&&c.rolls.length!==out.count)problems.push('Expected '+c.rolls.length+' dice, used '+out.count+'.');
  if(c.inputs&&out.reads!==c.inputs.length)problems.push('Expected '+c.inputs.length+' inputs, used '+out.reads+'.');
  if(out.prompt!==null)problems.unshift('Unexpected input request: '+out.prompt);
  if(out.error)problems.unshift(out.error);
  return {pass:!problems.length,label:c.label,call:c.call,inputs:c.inputs,rolls:c.rolls,
    expected:expected.join('\n'),actual:[out.log.trim(),out.value!==null||!c.lines&&!c.stdout&&!c.outfile?pyValue(out.value):'',c.outfile!==undefined?'scores.txt\n'+(out.file??'(missing)'):''].filter(Boolean).join('\n').slice(0,1900),
    problem:problems[0]||''};
}
function pyValue(v){
  if(v===null)return 'None';
  if(v===true)return 'True';
  if(v===false)return 'False';
  return JSON.stringify(v);
}
async function markCode(item,draft,whole=false){
  const tests=item.tests;
  const runs=await runPython(whole?draft:isolated(item,draft),tests);
  // Show student line numbers when an exception comes from this task's draft.
  const prefix=whole ? 0 : isolated(item,'# start').split('# start')[0].split('\n').length-1;
  return tests.map((c,i)=>{
    const row=checkCase(c,runs[i]);
    if(prefix&&row.problem)row.problem=row.problem.replace(/File "<string>", line (\d+)/g,(text,line)=>
      Number(line)>prefix?'Your function, line '+(Number(line)-prefix):text);
    return row;
  });
}

