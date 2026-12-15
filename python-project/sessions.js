'use strict';
const blocks=[
 ['Design the game','Turn a brief into functions and sign in two players.'],
 ['Score each turn','Implement the rules, then play one complete round.'],
 ['Finish a match','Repeat rounds, resolve ties and store results.'],
 ['Test and refine','Rank the winners, integrate the game and review it.']
];
let nextLesson=0;
function lesson(title,spec,quiz,teach,example,prediction,explain,plan,hint,pseudo,trial,stretch,exit){
  Object.assign(work[nextLesson++],{title,spec,quiz,teach,example,prediction,explain,plan,hint,pseudo,trial,stretch,exit});
}
lesson('From brief to algorithm','2.1.1 · 2.1.2 · 2.2.1',
 ['How many player turns are there before any tie-break?','5|10|20',1,'Each of two players takes one turn in each of five rounds.'],
 'Decomposition breaks a problem into smaller jobs. Sketch six jobs for this game, from checking players to showing the leaderboard. Abstraction keeps details that affect the result. We need the dice values, but the colour of each die can be ignored. A function is a named block. A parameter is a local name for the information it receives. Return sends its answer back to the caller.',
 `def label(level):
    text = "Level " + str(level)
    return text

print(label(3))`,'Level 3',
 'The call supplies the integer 3. str converts it to text before the two strings join. The caller prints the value returned by label.',
 'Read the game brief. Draw a structure chart or indent a written plan under input, processing and output. Give at least six measurable success criteria. Then write pseudocode for the round heading.',
 'Change the integer to a string before joining it to text. Preserve the spaces either side of the number.',
 'Take the round number\nConvert the number to text\nJoin the fixed words and the number\nReturn the heading',
 'Compare the first, middle and last headings. Explain why testing only round 1 would miss a hard-coded answer.',
 'Design a second version that could display a different match length. Record what else would need to change.',
 'Which detail did you leave out of your design, and why was it safe to do so?');
lesson('Names, strings and input','2.2.1 · 2.2.2 · 2.2.3',
 ['What type does input() normally return in Python?','Integer|Boolean|String',2,'Keyboard input starts as text, even when it contains digits.'],
 'A string holds a sequence of characters. Methods return new strings. strip() removes spaces and other whitespace from both ends. upper() and lower() make comparisons consistent. Normalising a name helps avoid two entries for the same person. It does not prove that they are authorised.',
 `def tidy(code):
    trimmed = code.strip()
    return trimmed.lower()

print(tidy("  TEAM Seven  "))`,'team seven',
 'The spaces around the name disappear. The space inside the name stays. Chaining methods gives the same effect as storing an intermediate result.',
 'Create a data dictionary for the two aliases, their PINs, the two running scores and the round number. Give each a type, example and rule. Specify what should happen to spaces and case.',
 'Use two string methods and keep their returned values. Do not remove spaces inside the name.',
 'Read text parameter\nRemove outside whitespace\nConvert to capitals\nReturn the new string',
 'Test a mixed-case alias, an empty string, spaces only and an alias containing a middle space. Compare input length with output length.',
 'Explain whether a real name containing a hyphen would be suitable for this club alias format.',
 'Why do we clean an alias but keep a PIN as the exact string entered?');
lesson('Search a player register','2.1.3 · 2.2.3 · 2.3.1',
 ['A PIN is 0421. Which representation preserves the leading zero?','"0421"|421|True',0,'A string preserves all four characters.'],
 'Each record contains two related fields. A list of records behaves like a two-dimensional array. In row[0] the index selects the first field. A linear search examines records in turn. Authentication checks that an alias and its fictional PIN belong to the same record. Use only the sample club codes.',
 `def has_pair(letter, number, pairs):
    for pair in pairs:
        if pair[0] == letter and pair[1] == number:
            return True
    return False

print(has_pair("B", 3, [["A", 3], ["B", 4]]))`,'False',
 'The list contains B and 3, but they occur in different records. The failure return is outside the loop so the last record gets a chance.',
 'Trace the search for JET through the sample register. Make a four-row truth table for alias matches AND PIN matches. State when the search may stop early.',
 'Compare both fields in one row using and. A failed first row is not enough to reject the player.',
 'FOR each record\n    IF both fields match THEN return True\nAFTER the loop return False',
 'Try the last record, a PIN borrowed from another player and an empty list. Explain why each case matters.',
 'Count the comparisons in the best and worst cases for a club with 50 players.',
 'What fault would a return False inside the loop introduce?');
lesson('Login and validation','2.2.1 · 2.3.1 · 2.4.1',
 ['Which loop fits an unknown number of attempts?','A loop of exactly five passes|A condition-controlled loop|No loop',1,'The stopping condition is a successful entry.'],
 'Validation asks whether data meets a rule. Authentication checks a claimed identity. The second player needs both a valid pair and a different alias. Use a condition-controlled loop, reading fresh values on each pass. A return inside the function can end the loop immediately.',
 `def choose(options, taken):
    for name in options:
        if name != taken:
            return name

print(choose(["Red", "Blue"], "Red"))`,'Blue',
 'Red is already in use so the function skips it. In your project you will ask for new input until both tests pass.',
 'Draw the login loop with two input boxes and one decision. Write the Boolean expression that must be true before the second player can join. List a retry message that does not reveal the PIN.',
 'Call clean_name before testing the alias. Always read both strings on every pass. Do not change the PIN to a number.',
 'REPEAT\n    Read and clean alias\n    Read PIN\n    IF different AND authorised THEN return alias\n    Display retry message',
 'Use an incorrect code followed by a correct one. Now try to sign in as the first player twice. Record which prompt comes next.',
 'Plan how you would limit consecutive mistakes and explain how that changes the calling code.',
 'Give one example each of validation and authentication in this game.');
lesson('Generate a fair die roll','2.2.3 · 2.3.2',
 ['Which interval describes a six-sided die?','0 to 5|1 to 5|1 to 6',2,'Both 1 and 6 are possible.'],
 'A library provides code you can reuse. The random module offers randint(low, high) with both endpoints included. A pseudo-random sequence can be repeated using a seed, which helps when testing. A repeated result alone is not a fault. Checking a sample can reveal mistakes but cannot prove fairness.',
 `import random

def draw():
    return random.randint(2, 4)

values = [draw() for i in range(20)]
print(all(2 <= x <= 4 for x in values))`,'True',
 'The list comprehension makes twenty calls. all checks the range of every result, regardless of the exact sequence.',
 'Write the input, process and output for roll(). Design a table with a column for each face. Predict roughly how often each face should appear in 60 rolls.',
 'Both arguments to randint are inclusive. Return a single integer each time the function is called.',
 'Use the random library\nGenerate one integer between the smallest and largest faces\nReturn the integer',
 'Run a sample of 60 rolls. Count each face. Record the smallest and largest result and discuss why six equal counts are unlikely.',
 'Compare two different samples. Explain why one small sample without a 6 would not prove that the die is faulty.',
 'Why are fixed rolls useful when testing scoring rules?');
lesson('Score odd and even sums','2.2.1 · 2.2.2',
 ['Which operator gives the remainder in Python?','%|//|**',0,'A remainder of zero after division by two identifies an even integer.'],
 'The first two dice determine the parity adjustment. Add their faces before checking the remainder. Add ten for an even sum or take five away for an odd sum. This function returns the change, which can be negative. The zero floor applies later to the running score.',
 `def tokens(total):
    if total % 2 == 0:
        return total + 3
    return total - 1

print(tokens(7))`,'6',
 'Seven leaves remainder one. The first return is skipped. The second subtracts one in this different scoring system.',
 'Work out the change for every possible sum from 2 to 12. Mark where a turn can lose points, gain nothing or gain points. Translate the two branches into pseudocode.',
 'Test the sum of both faces. For 1 and 2 the result at this stage is negative two.',
 'total = first + second\nIF total MOD 2 equals 0\n    return total plus the even bonus\nELSE return total minus the odd penalty',
 'Check 1 and 2, 2 and 3, and 6 and 6. The last pair will earn a separate bonus later. Include both odd and even paths.',
 'Enumerate the 36 ordered pairs. Count how many have an even sum and how many lose points before clamping.',
 'Why would checking a % 2 alone lead to incorrect awards?');
lesson('Doubles and the zero floor','2.1.2 · 2.2.1 · 2.3.2',
 ['A player on 1 rolls 1 and 2. What is the new total?','1|-1|0',2,'The signed change is −2. The total cannot fall below zero.'],
 'A double compares the original two faces for equality. Every double has an even sum. Add the bonus die once without rechecking parity. Apply the signed change to the old score before enforcing the lower bound. max(0, value) chooses the greater value.',
 `def balance(previous, cost):
    updated = previous - cost
    return max(0, updated)

print(balance(2, 5))`,'0',
 'The intermediate balance is negative. max prevents the stored value from becoming negative.',
 'Trace old score, ordinary change, bonus and new total for a losing roll at scores 0, 1, 2 and 3. Then trace a double with an odd bonus die.',
 'Use equality on the dice, not on their sum. A non-double must ignore any supplied extra face.',
 'Add adjusted points to existing score\nIF faces equal THEN add extra once\nReturn the greater of total and zero',
 'Compare the zero boundary and a real loss from 8 to 6. Test 6, 6 with a bonus 6. The maximum change in one turn is 28.',
 'Prove the largest possible score after five rounds. Give a five-round sequence that finishes on zero.',
 'Why would clamping the turn change itself make it impossible to lose points?');
lesson('Assemble one turn','2.1.2 · 2.2.3 · 2.3.2',
 ['For 4, 4 and a bonus 4, how many dice are used?','Two|Three|Four',1,'Only the first pair can trigger one bonus.'],
 'Combine subprograms so each has one responsibility. A list can bundle values for a caller. In this project the first two entries are faces, position 2 is the bonus or zero, and position 3 stores the new score. An unused bonus is represented by zero because zero cannot be rolled.',
 `def parcel(x, y):
    gift = 0
    if x == y:
        gift = 2
    return [x, y, gift, x + y + gift]

print(parcel(3, 3)[3])`,'8',
 'The final value is at index 3 because positions start at zero. Your bonus will come from another roll.',
 'Design a trace with a column for every call to roll(). Compare 2, 3 with 2, 2, 3. Explain what would happen if the third die were always taken.',
 'Initialise extra before testing for a double. Use roll(), including for the bonus, so the tests can supply known faces.',
 'Draw a and b\nSet bonus to zero\nIF equal THEN draw a third die\nCompute the new total\nReturn four values in order',
 'Compare a normal pair, a double and three matching faces. Check the number of rolls as well as the returned list.',
 'Design a record using named fields instead of numbered positions. Discuss readability and compatibility with the other functions.',
 'What makes zero a useful value for a missing bonus die?');
lesson('Report a score change','2.2.2 · 2.2.3 · 2.3.1',
 ['Which expression gives the change in a score?','new − old|old − new|new + old',0,'Subtracting the previous score gives the signed change.'],
 'A formatted string places expressions inside braces. A stable output format makes a program easier to test. Unpacking assigns several list items to names in one statement. Use the actual change rather than the raw penalty if the score reached zero.',
 `def receipt(name, before, after):
    difference = after - before
    return f"{name} | change {difference}"

print(receipt("Blue", 12, 9))`,'Blue | change -3',
 'The two expressions are replaced by their values. The separator and spaces are literal parts of the output.',
 'Sketch the output for an ordinary turn, a double and a loss that stops at zero. Label which list position supplies each value.',
 'The fourth item is the new score. Calculate the change by subtracting old from that value. Check all spaces around the vertical bars.',
 'Unpack the four values\nCalculate actual change\nReturn one formatted string with alias, faces, change and total',
 'Try a player on 1 losing two raw points. Check that the displayed change is −1. Compare your line character by character against the target.',
 'Create an alternative layout with separate labels for both dice and the bonus. Keep the assessed format in your submitted function.',
 'Why is returning a string more reusable here than printing inside report()?');
lesson('Play a full round','2.1.2 · 2.2.3 · 2.3.2',
 ['If names[1] is PIP, where is PIP’s old score?','scores[0]|scores[1]|scores[2]',1,'The same index links a name to its running total.'],
 'A counted loop visits each player exactly once. Parallel lists use matching indices. The order matters. Read the old score, pause, generate a turn, report it and only then replace the stored score. If you overwrite it too early, the displayed change will always be zero.',
 `values = [3, 7]
for i in range(2):
    old = values[i]
    values[i] = old + i + 1
print(values)`,'[4, 9]',
 'Index 0 gains one and index 1 gains two. Updating one item leaves the other item untouched.',
 'Use two columns, one per player. Trace both scores through a round where the first loses points and the second earns a bonus. Mark when each value is overwritten.',
 'Pause with input() once per player. Use turn[3] only after printing the line built with the previous score.',
 'FOR each player index\n    Pause for Enter\n    Take a turn from their old score\n    Print their report\n    Store the new score\nReturn scores',
 'Use two different starting totals. Check the two report lines, the order of the prompts and both final scores.',
 'Refactor a copy so it works for three aliases. Identify which other game rules would need to change.',
 'Which bug can arise if both players use scores[0]?');

lesson('Count five rounds','2.1.2 · 2.2.1 · 2.3.2',
 ['Which range produces round numbers 1 to 5?','range(5)|range(1, 5)|range(1, 6)',2,'Python excludes the stop value.'],
 'A counted loop is appropriate because the number of main rounds is fixed. Initialise the list of scores once before that loop. Each call to play_round needs the previous pair of totals. The outer loop runs five times and the inner loop visits two players each time.',
 `values = [0, 0]
for n in range(1, 4):
    values[0] += n
    values[1] += 2
print(values)`,'[6, 6]',
 'The first player gains 1, 2 and 3. The second gains 2 three times. Moving initialisation inside the loop would discard earlier totals.',
 'Draw a trace table for five identical rounds. Player one gains 16 every round and player two gains 2. Record the heading and both scores after every pass.',
 'Write the first and last values produced by range on paper. Store the result of play_round on every pass.',
 'Set both scores to zero\nFOR round numbers 1 to 5 inclusive\n    Print heading\n    Replace scores with the result of play_round\nReturn scores after the loop',
 'Check that headings start at 1, end at 5 and appear exactly once per round. Verify ten player prompts and both totals.',
 'Add a separate history list using a copy of each pair of scores. Explain why saving repeated references to the same list can be misleading.',
 'Why must the return statement sit outside the round loop?');
lesson('Break a tie','2.1.2 · 2.2.1 · 2.3.2',
 ['Two players finish on 51 each. The tie-break rolls are 3 and 6. What score is saved?','57|51|6',1,'The tie-break selects the winner. The five-round score stays at 51.'],
 'A tie-break needs a condition-controlled loop because ties can repeat. Work with local comparison values so the original scores stay unchanged. If one score is already higher, skip the loop entirely. Return a player index so the caller can retrieve both the name and the winning total.',
 `values = [2, 2, 4]
i = 0
while values[i] == 2:
    i += 1
print(i)`,'2',
 'The condition is true twice. On the third check the item is 4 so the loop ends.',
 'Trace a match ending 80 to 80. Feed the pairs 4 and 4, 1 and 1, then 2 and 6. Record comparison values, original scores and winning index.',
 'Copy the two numbers to local variables. Reassign both on every tie. Compare them after leaving the loop.',
 'Take both scores\nWHILE the comparison values are equal\n    Roll one die for each player\nReturn the index of the larger comparison value',
 'Test each ordinary winner, an immediate tie-break and at least two repeated ties. Count the number of extra dice in each case.',
 'Show how to record the number of tie-break passes without changing the returned player index.',
 'What could go wrong if a tie-break reused take_turn()?');
lesson('Append a winning record','2.2.3 · 2.3.1',
 ['Which file mode preserves existing records when adding another?','"a"|"w"|"r"',0,'Append mode writes at the end. Write mode replaces the contents.'],
 'A file outlives the program that created it. Store one record on each line with a comma between fields. Convert the numeric score to text before writing. A with block closes the file on exit. The browser supplies a temporary file in tests and keeps scores.txt locally after a completed project game.',
 String.raw`with open("scores.txt", "a") as f:
    f.write("RED,12\n")
    f.write("BLUE,9\n")
with open("scores.txt", "r") as f:
    print(len(f.readlines()))`,'2',
 'Each newline ends one record. Opening for reading after the with block sees both completed writes.',
 'Specify the record layout, allowed alias characters and a sample file after three games. Explain why a comma in an alias would cause a problem.',
 'Use append mode and put a newline after every score. This function writes a file, so no return value is needed.',
 'Open scores.txt for appending\nWrite name, comma, score as text and a newline\nClose the file',
 'Test a missing file, a file containing earlier scores and a winner with zero points. Check the old lines survive.',
 'Export the game and use an IDE to inspect the file in its working directory. Compare the effects of append and write on a disposable copy.',
 'Why would opening the file in write mode make a historical leaderboard impossible?');
lesson('Parse a score record','2.2.2 · 2.2.3',
 ['What is "9" + "10" in Python?','19|910|An integer',1,'Adding strings concatenates their text.'],
 'Parsing converts stored text into meaningful fields. strip() removes the newline, split(",") creates the field list and int() converts the score. Without conversion, sorting compares the characters of the score rather than its numerical value.',
 `line = "EAST,27"
fields = line.split(",")
points = int(fields[1])
print(points + 3)`,'30',
 'The score starts as text in field 1. After conversion, adding 3 gives the number 30.',
 'Sketch the changing types as a line moves from text to a list of strings and then a mixed record. Give a reason to keep the name as text.',
 'Split on the comma and convert only the second field. Return a two-item list.',
 'Remove surrounding whitespace\nSeparate the two fields\nReturn the name and the integer score in a list',
 'Use totals of 0, 12 and 140. Try a damaged row in Run code and record the error for hour 19. Do not assume every real file is tidy.',
 'Compare the result of sorting the text values "9" and "100" against sorting their integer equivalents.',
 'What error might occur if the second field contained the word ten?');
lesson('Read the score history','2.2.3 · 2.3.1 · 2.3.2',
 ['What should a new leaderboard contain before anyone has won?','One row of zeroes|A fabricated winner|An empty list',2,'An empty collection represents the absence of results.'],
 'Iterating through an open file produces one line at a time. Append valid records to a list. A missing file can raise OSError. Handle it explicitly so the first game can still run. Keep individual record validation in the parser to avoid repeating those rules.',
 String.raw`with open("scores.txt", "w") as f:
    f.write("A\n\nB\n")
count = 0
with open("scores.txt", "r") as f:
    for line in f:
        if line.strip():
            count += 1
print(count)`,'2',
 'The middle line becomes an empty string. An empty string is false in a condition, so it is skipped.',
 'Draw the paths for a missing file, an empty file, a blank line and a valid record. Decide where the list must be created and returned.',
 'Use try and except OSError around the file access. Check for None from the parser before appending a row.',
 'Start an empty list\nTRY opening for reading\n    For each non-blank line parse and keep valid rows\nON file error return an empty list\nReturn the collected rows',
 'Use the four supplied file cases. Check the original order and that two wins by the same player both survive.',
 'Compare a missing file with a file you lack permission to read. Explain why a real application would distinguish them.',
 'Why should reading the file leave its original contents unchanged?');
lesson('Sort the top five','2.1.3 · 2.2.3',
 ['For descending order, when should adjacent scores swap?','Left is smaller|Left is larger|They are equal',0,'A larger right-hand score should move left.'],
 'Bubble sort compares neighbours and moves a small score towards the end on each pass when sorting in descending order. Swap whole records, keeping names and scores paired. Leaving tied entries in place preserves file order. A slice such as board[:5] returns up to five entries.',
 `numbers = [2, 5, 4]
for i in range(len(numbers) - 1):
    if numbers[i] < numbers[i + 1]:
        numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]
print(numbers)`,'[5, 4, 2]',
 'The 2 moves twice. This example needs only one pass, but other input may need more. Trace [1, 2, 3] to see why.',
 'Trace every swap for scores 9, 100, 8, 100, 12, 17. Label the two 100-point records differently. Record the output after each full pass.',
 'Compare board[i][1] with board[i + 1][1]. Keep the final comparison inside the list. Slice only after ordering the whole list.',
 'Copy records\nRepeat passes with a shrinking last index\n    Swap adjacent records when left score is smaller\nReturn the first five records',
 'Check an empty file, two wins, more than five wins and equal scores. Confirm names stay attached to their own totals.',
 'Add a flag to stop after a pass with no swaps. Compare comparison counts for sorted and reversed input.',
 'How would swapping on equal scores change which player appears first?');
lesson('Display the leaderboard','2.2.1 · 2.2.3',
 ['Which index contains the highest score after a descending sort?','1|0|5',1,'The first list item has index 0.'],
 'Presentation separates stored data from what a player sees. A zero-based index is useful for a program while people expect places to begin at one. Iterate over the actual number of rows returned by top_five. An empty board needs an informative message.',
 `teams = [["Red", 7], ["Blue", 4]]
i = 1
print(i + 1, teams[i][0], teams[i][1])`,'2 Blue 4',
 'Index 1 selects the second record. Adding one changes the display rank only.',
 'Sketch three screens for no results, two results and seven results. Label the highest displayed rank and the record index behind it.',
 'Call top_five once. Use range(len(best)) so a short leaderboard will not access missing records.',
 'Get ordered records\nIF empty THEN print the empty message\nFOR each available index print position, name and score',
 'Compare the output with the expected spacing. Check that a sixth winner is absent and a repeated winner is allowed.',
 'Design a display with aligned columns and a winner badge. Explain how you would keep the data model independent of the layout.',
 'Why would range(5) alone be unsafe here?');
lesson('Connect the whole game','2.1.2 · 2.2.3 · 2.3.2',
 ['Which step must come immediately before displaying an updated board?','Read the latest records|Reset the file|Re-roll the winning score',0,'The current win must be saved and the new file read before displaying it.'],
 'Integration joins tested parts into one program. A caller supplies arguments in the expected order and uses each result correctly. The winner’s index links two lists. Use the original five-round total when saving a win, even after several tie-breaks. Keep the main function short enough to read as an outline.',
 `names = ["A", "B"]
scores = [18, 29]
index = 1
print("Winner", names[index], scores[index])`,'Winner B 29',
 'The same index selects a matching alias and total. The caller can use this number again when saving.',
 'Write a call diagram beginning at main(). Show which values travel from login to match, from match to decide, and from save_win to leaderboard through the file.',
 'Call login with an empty string for player one, then pass their name to the second login. Never call a new roll to recover the winning score.',
 'Log in two different players\nRun match and decide winner index\nPrint Winner, alias and original total\nAppend the win\nRead and display the scores',
 'Test a normal win, a repeated tie and a rejected login. Check your own functions together in My game after finishing the isolated tests.',
 'Trace a data flow error where the name comes from one list position and the score from the other. Design a test that exposes it.',
 'Why can a function pass every individual check but fail when connected to other functions?');
lesson('Repair damaged records','2.3.1 · 2.3.2 · 2.5.2',
 ['Which is an invalid integer score just above the valid range?','140|141|"high"',1,'141 has the correct type but is out of range. A word is erroneous data for an integer field.'],
 'A syntax error stops Python parsing the code. A logic error can produce an incorrect result without stopping. A runtime exception can interrupt a match. Refine parse_row by checking the number of fields, alias and score before converting text. A failed row should return None so the reader can continue.',
 `def whole(text):
    if not text.isdigit():
        return None
    return int(text)

print(whole("8x"))`,'None',
 'The conversion is skipped when a non-digit appears. Validation order prevents a runtime exception.',
 'Run the original parser on a damaged entry. Record its behaviour. Plan normal, boundary, invalid and erroneous cases. Choose one defect to explain with a before-and-after trace.',
 'Check len(parts) before indexing. Validate the alias with isalpha and upper. Check isdigit before int. Use the maximum of 140 from hour 7.',
 'Reject a wrong field count\nReject a blank, non-letter or lower-case name\nReject non-digits\nConvert and check the upper limit\nReturn the valid pair or None',
 'Try 0, 140, 141, a missing delimiter, an extra field, negative points and a word. Re-run the original three valid cases to check for regressions.',
 'Download the program into an IDE. Set a breakpoint before conversion and inspect the values of parts for a good row and a corrupt row. Record what you saw.',
 'Which test gave the clearest evidence that the refinement worked?');
lesson('Replay and final evaluation','2.1.2 · 2.3.2 · 2.5.2',
 ['What does terminal testing check?','One unfinished line|Only the first function|The complete program against its requirements',2,'Iterative tests helped during development. Terminal testing checks the integrated outcome.'],
 'Separate a game from a session. main() creates new players and scores for one game. The outer loop can call it again while the file remains. An inner loop validates the replay response. Finish with terminal tests, including a repeat game. Evaluate each original success criterion against a real result.',
 `answers = ["?", " Y "]
answer = ""
for raw in answers:
    answer = raw.strip().lower()
    if answer in ["y", "n"]:
        break
print(answer)`,'y',
 'The first response fails. The second becomes y after trimming and case conversion. Invalid input must not start another match.',
 'Plan an acceptance test for each requirement. Include a repeat game and a repeated tie. Decide which data resets and which must persist. Use the portfolio to record evidence.',
 'The outer loop starts a game. The inner loop must only ask for a decision. Clear the previous answer before starting that inner loop.',
 'Start with y\nWHILE replay is y\n    Play one match via main\n    Clear response\n    UNTIL a valid y or n is entered ask again',
 'Run the combined checks in My game. Play a complete session with two fictional accounts. Download and run your .py file in a desktop IDE. Check the score history after restarting.',
 'Evaluate maintainability, user experience and limitations. Implement one improvement in a copy and repeat the tests that could be affected.',
 'Which requirements have convincing evidence, which still need work and what would you change next?');

