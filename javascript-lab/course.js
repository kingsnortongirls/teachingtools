// All examples, tasks and questions are original. Each test uses a separate call.
// Fields in a form are strings. Function tasks use typed arguments instead.
const units = [
  ['First steps', 'Connect JavaScript to a web page.'],
  ['Decisions', 'Turn inputs into useful decisions.'],
  ['Loops and data', 'Work with sequences, text and tables.'],
  ['Putting it together', 'Build, debug and test a complete solution.']
];
const lessons = [];
const result = 'document.getElementById("result")';
const show = result + '.textContent = ';
const read = id => 'document.getElementById("' + id + '").value';
const randomInt = (min,max) => min + Math.floor(Math.random()*(max-min+1));
const pick = xs => xs[randomInt(0,xs.length-1)];
const word = () => pick(['Ada','Lin','Ravi','Zoe','Sam','Noor']) + randomInt(1,89);
const form = (fields, channel='page') => ({fields,channel});
const fn = (name,...fields) => ({name,fields,channel:'return'});
function add(item){
  item.id = lessons.length + 1;
  item.unit = Math.floor(lessons.length/5);
  item.spec = '1.3.4(a) · Appendix 5d' + (item.link ? ' · ' + item.link : '');
  // Each annotated line pairs a statement with its explanation.
  item.demo = item.example.split('\n').map(line=>line.split(' ◇ '));
  item.code = item.demo.map(row=>row[0]).join('\n');
  item.sample = item.sample || [];
  item.demoIO = item.demoIO || form([]);
  item.start = item.start ?? (item.io.name ?
    `function ${item.io.name}(${item.io.fields.join(', ')}) {\n  // Write your solution here\n}\n` :
    '// Write your solution here\n');
  lessons.push(item);
}
add({
  title:'Change a web page', task:'Make a welcome sign',
  goal:'Find a page element by its ID and replace its text.',
  theory:['A browser turns HTML into a tree of objects called the Document Object Model (DOM). A script can change these objects after the page has loaded.','An id identifies one element. document.getElementById("result") finds that object. Assigning to its textContent replaces the visible text. An assignment stores the value on the right in the destination on the left.'],
  pitfall:'An ID is case-sensitive. "Result" and "result" identify different elements. Put literal text in quotes.',
  bridge:['print("Open")','print("Open")',show+'"Open";'],
  example:`const sign = ${result}; ◇ Find the element with id="result". The variable sign now refers to that element.
sign.textContent = "Closed"; ◇ The first assignment puts Closed on the page.
sign.textContent = "Open"; ◇ The second assignment replaces Closed with Open. Only the last value remains.`,
  predict:['What will the visitor see at the end?','Closed|Open|ClosedOpen',1,'Both assignments target the same element. The second replaces the first.'],
  guided:['Complete the lookup and display Ready.',`const box = document.«getElementById»("result");
box.«textContent» = "Ready";`,'Use the method to find the element, then change its text property.'],
  io:form(['club']), brief:'The supplied line reads the club name. Display Welcome to followed by a space and that name in result. Keep the original spelling. For Chess the page should show Welcome to Chess.',
  start:`const club = ${read('club')};\n`,
  solution:`const club = ${read('club')};\n${show}"Welcome to " + club;`,
  cases:[['Chess'],['Robotics'],['Art Club'],['AI']], extra:()=>[word()], answer:c=>'Welcome to '+c,
  hint:'Use + to join two strings. The space goes inside the quotes.', pseudo:'Read club\nJoin "Welcome to " and club\nDisplay the joined string',
  scaffold:`const club = ${read('club')};\nconst sign = ${result};\nsign.textContent = /* join the text and club */;`,
  stretch:'Display the club name twice, first as typed and then in capitals.',
  exam:[['Which value is a string literal?','result|"result"|document',1,'Quotation marks delimit a string.'],['Why store the result of a lookup in a variable?','To reuse the element|To create a new heading|To change its ID automatically',0,'The reference can be used for several updates.']]
});
add({
  title:'HTML, CSS and JavaScript', task:'Build a status panel',
  goal:'Identify which layer supplies structure, appearance and behaviour.',
  theory:['HTML defines elements such as a paragraph or a form. CSS describes their appearance. A rule such as #result { color: navy; } selects a single ID, whereas .notice selects a class.','JavaScript supplies behaviour. Changing the contents of a styled element keeps its CSS rules in place. innerHTML can interpret markup. Prefer textContent for user input so it stays plain text.'],
  pitfall:'CSS uses a # before an ID selector. getElementById takes the ID itself, without the #.',
  bridge:['label = "Board " + room','label = "Board " + room','const label = "Board " + room;'],
  sample:['B2'],demoIO:form(['room']),
  example:`const room = ${read('room')}; ◇ Read the room from the HTML input. The example starts with B2.
const panel = ${result}; ◇ The paragraph already has an ID and a CSS rule.
panel.textContent = "Room " + room; ◇ Join the fixed label to the current value. The CSS colour stays the same.`,
  predict:['With B2 in the field, what appears in the paragraph?','room|RoomB2|Room B2',2,'The string literal includes a trailing space.'],
  guided:['Use the class selector for notice and an ID selector for result.','«.notice» { color: navy; }\n«#result» { font-size: 18px; }','A full stop selects a class. A hash selects an ID.'],
  io:form(['event','room']), brief:'Use both fields to change the status panel. For Coding and IT3 display Coding in IT3 in the result paragraph. The existing CSS styles it for you.',
  start:`const eventName = ${read('event')};\n`,
  solution:`const eventName = ${read('event')};\nconst room = ${read('room')};\n${show}eventName + " in " + room;`,
  cases:[['Coding','IT3'],['Art','A1'],['Choir','Main Hall']],extra:()=>[word(),'IT'+randomInt(1,9)],answer:(a,b)=>a+' in '+b,
  hint:'Use a separate variable for each field. Keep the word in between two spaces.',pseudo:'Read event and room\nJoin event, " in " and room\nUpdate the paragraph',
  scaffold:`const eventName = ${read('event')};\nconst room = /* read the second field */;\n${show}/* build the message */;`,
  stretch:'In Playground, change the CSS to make the notice look like a departure board.',
  exam:[['Which layer defines the structure of a form?','JavaScript|CSS|HTML',2,'HTML supplies the input elements.'],['Which rule changes every paragraph?','p { color: red; }|.p { color: red; }|#p { color: red; }',0,'An element selector needs no prefix.']]
});
add({
  title:'Choose an output method', task:'Send a personalised alert',
  goal:'Distinguish an alert, a document write and an element update.',
  theory:['alert(message) asks the browser to show a dialogue. document.write(message) writes into the document stream and can replace a loaded page. It is useful to recognise in exam questions.','An update through innerHTML changes one element and can include fixed markup. The lab captures alerts and document writes in separate output areas so that you can inspect all three without losing your work.'],
  pitfall:'console.log is a debugging aid. It will not put a message in the result paragraph or an alert.',
  bridge:['print("Saved")','print("Saved")','alert("Saved");'],
  example:`${result}.innerHTML = "Online"; ◇ Change the supplied page element using a fixed, trusted string.
document.write("Log started"); ◇ The lab records document writes separately from the element.
alert("Connected"); ◇ Capture this dialogue in the alert output area.`,
  predict:['What text belongs to the alert?','Online|Connected|Log started',1,'Only the argument to alert appears in the dialogue.'],
  guided:['Write Hi to the document stream, then show an alert.','document.«write»("Hi");\n«alert»("Saved");','write is a method of document. alert is called directly.'],
  io:form(['alias'],'alert'),brief:'Read the fictional alias and display exactly one alert. For Sky the message must be Hello, Sky! Include the comma, space and exclamation mark.',
  start:`const alias = ${read('alias')};\n`,solution:`const alias = ${read('alias')};\nalert("Hello, " + alias + "!");`,
  cases:[['Sky'],['Bo'],['Blue Moon']],extra:()=>[word()],answer:x=>'Hello, '+x+'!',
  hint:'Put the whole expression inside alert(...).',pseudo:'Read alias\nBuild greeting with punctuation\nSend one alert',scaffold:'const alias = '+read('alias')+';\nalert("Hello, " + /* finish the message */);',
  stretch:'Send the greeting to the result paragraph as well. Compare the outputs.',
  exam:[['Which output method can replace an already loaded document?','alert|document.write|textContent',1,'Writing to the document stream after load may clear the page.'],['Which property interprets HTML tags?','innerHTML|value|textContent',0,'innerHTML parses markup. Use textContent for untrusted text.']]
});
add({
  title:'Variables and constants', task:'Price a shopping basket',link:'2.2.1(a)',
  goal:'Store a fixed price and update a running total in sequence.',
  theory:['A variable gives a value a meaningful name. Use let when you need to assign a new value and const for a binding you will not reassign. JavaScript infers types from the values.','A sequence executes in order. The right-hand side of total = total + 2 uses the current value, adds two and stores the new value. total += 2 is shorthand.'],
  pitfall:'Assigning to a const again causes an error. A fixed unit price and a changing total have different jobs.',
  bridge:['total += 2','total = total + 2','total += 2;'],
  example:`const price = 4; ◇ Each item costs £4. This value stays fixed.
let total = price * 3; ◇ Three items cost £12. Store that as the first total.
total += 2; ◇ Add one delivery charge. The total is now £14.
${show}total; ◇ Display the number 14.`,
  predict:['What is the final value of total?','12|18|14',2,'Multiply first, then add one delivery charge.'],
  guided:['Declare a fixed fee and a changing total.','«const» fee = 3;\n«let» total = 10;\ntotal += fee;','The fee stays fixed. The next assignment changes total.'],
  io:form(['books']),brief:'Each book costs £7. A single £3 delivery charge applies to each order. Read the positive number of books and show the total as a number without a currency symbol.',
  start:`const books = Number(${read('books')});\n`,solution:`const books = Number(${read('books')});\nconst price = 7;\nlet total = books * price;\ntotal += 3;\n${show}total;`,
  cases:[[1],[2],[5],[10]],extra:()=>[randomInt(12,70)],answer:n=>n*7+3,
  hint:'Delivery applies to the whole basket once.',pseudo:'Multiply books by 7\nAdd 3 to that product\nDisplay total',scaffold:`const books = Number(${read('books')});\nlet total = /* cost of books */;\ntotal += /* delivery */;\n${show}total;`,
  stretch:'Make delivery free for baskets of at least five books.',
  exam:[['What does x += 4 do when x is the number 3?','Stores 7|Stores 34|Compares 3 and 4',0,'It adds four and assigns the result.'],['Which declaration allows reassignment?','const price = 7;|let price = 7;|const price;',1,'Use let for a binding that will change.']]
});
add({
  title:'Types and casting',task:'Add two form values',
  goal:'Explain concatenation and convert text to numbers before adding.',
  theory:['An input element’s value is a string, even if it contains digits. The + operator joins strings if either operand is a string. Adding the strings "10" and "5" gives "105".','Number(text) converts a numeric string into a number. String(value) converts back to text. Number("abc") gives NaN. An empty or whitespace-only string converts to zero, so validate blanks first when they matter.'],
  pitfall:'Number(a + b) converts the joined text too late. Convert the individual operands first.',
  bridge:['float(a) + float(b)','float(a) + float(b)','Number(a) + Number(b)'],
  sample:['10','5'],demoIO:form(['a','b']),
  example:`const a = ${read('a')}; ◇ The input provides the string "10".
const b = ${read('b')}; ◇ The second value is the string "5".
alert(a + b); ◇ Concatenation produces the text 105 in the alert.
${show}Number(a) + Number(b); ◇ Both operands are now numbers. The paragraph displays 15.`,
  predict:['Which pair appears, in the order alert then paragraph?','15 and 15|105 and 15|105 and 105',1,'Converting both strings before adding changes how + behaves.'],
  guided:['Convert both strings before adding them.','const sum = «Number»("8") + «Number»("2");','Number converts each operand separately.'],
  io:form(['first','second']),brief:'Read two numeric strings, first and second. Display their arithmetic sum in result. Inputs can be negative or decimal. Show the number only.',
  start:`const a = ${read('first')};\nconst b = ${read('second')};\n`,
  solution:`const a = ${read('first')};\nconst b = ${read('second')};\n${show}Number(a) + Number(b);`,
  cases:[['8','2'],['0','9'],['-4','7'],['2.5','1.25']],extra:()=>[String(randomInt(11,80)),String(randomInt(3,12))],answer:(x,y)=>Number(x)+Number(y),
  hint:'If 8 and 2 give 82, check the types of both operands.',pseudo:'Read first and second as text\nCast each to a number\nAdd the numbers and display the result',
  scaffold:`const a = ${read('first')};\nconst b = ${read('second')};\n${show}Number(a) + /* convert b */;`,stretch:'Detect a blank input before converting it and show Missing.',
  exam:[['What is the type of a form input’s value?','Number|Boolean|String',2,'Even digits arrive as text.'],['What does Number("4" + "2") produce?','42|6|NaN',0,'The strings join before Number runs.']]
});

add({
  title:'Arithmetic, DIV and MOD',task:'Pack complete boxes',
  goal:'Translate integer division, remainder and powers into JavaScript.',
  theory:['For non-negative integers, DIV counts complete groups and MOD counts what is left. JavaScript / gives ordinary division. Use Math.floor(a / b) for full groups and a % b for the remainder.','Exponentiation uses **. OCR pseudocode uses ^ for powers, but JavaScript uses ^ for bitwise exclusive OR. Parentheses make the intended calculation clear.'],
  pitfall:'Rounding to the nearest whole number can invent a full box. Round a positive quotient down.',
  bridge:['n // 8, n % 8, n ** 2','n DIV 8, n MOD 8, n ^ 2','Math.floor(n / 8), n % 8, n ** 2'],
  example:`const n = 19; ◇ There are 19 items and space for four per box.
const full = Math.floor(n / 4); ◇ 19 divided by 4 is 4.75, so four boxes can be filled.
const left = n % 4; ◇ Four groups use 16 items. Three remain.
${show}full + ":" + left; ◇ The colon joins both numbers as text: 4:3.`,
  predict:['What does the final line display?','5:1|4:3|4.75:3',1,'4 × 4 + 3 = 19.'],
  guided:['Complete the translation of 17 DIV 5 and 17 MOD 5.','const q = Math.«floor»(17 / 5);\nconst r = 17 «%» 5;','floor gives the whole quotient for these positive values. % gives the remainder.'],
  io:form(['items']),brief:'Pack a non-negative whole number of items into boxes of eight. Display full boxes and remaining items separated by a colon, with no spaces. For 19 items show 2:3.',
  start:`const items = Number(${read('items')});\n`,
  solution:`const items = Number(${read('items')});\nconst boxes = Math.floor(items / 8);\n${show}boxes + ":" + (items % 8);`,
  cases:[[19],[0],[7],[8],[16]],extra:()=>[randomInt(21,199)],answer:n=>Math.floor(n/8)+':'+n%8,
  hint:'If the number is exactly divisible by eight, the remainder is zero.',pseudo:'boxes = items DIV 8\nleft = items MOD 8\nDisplay boxes, colon, left',scaffold:`const items = Number(${read('items')});\nconst boxes = Math.floor(/* quotient */);\nconst left = /* remainder */;\n${show}boxes + ":" + left;`,
  stretch:'Add a calculation for the number of boxes needed to carry every item, including the leftovers.',
  exam:[['Which expression evaluates to 81?','3 ^ 4|3 ** 4|3 * 4',1,'** raises 3 to the fourth power.'],['What is 8 MOD 8?','8|1|0',2,'One whole group leaves no remainder.']]
});
add({
  title:'Forms and events',task:'Build an area calculator',link:'2.1.2(a)',
  goal:'Read current field values when a button is pressed.',
  theory:['A form groups inputs. The input’s id lets a script find it. A click is an event. An event handler is a function the browser runs in response.','In this lab Run code acts as the button. It runs your statements with the current inputs. On a normal page, button.addEventListener("click", calculate) registers a function to run on each click.'],
  pitfall:'Read the current values inside the handler. Values read only when the page loads will go stale.',
  bridge:['width = float(input())','width = float(input("Width"))',`const width = Number(${read('width')});`],
  demoIO:form(['length','width']),sample:['5','3'],
  example:`function perimeter() { ◇ Define a handler. Its body runs only when called.
  const a = Number(${read('length')}); ◇ Read the current length and convert it to a number.
  const b = Number(${read('width')}); ◇ Do the same for width.
  ${show}2 * (a + b); ◇ Add adjacent sides first and double the sum.
} ◇ End the handler definition.
perimeter(); ◇ Run the handler once, as a button click would.`,
  predict:['What perimeter is displayed for length 5 and width 3?','16|13|15',0,'2 × (5 + 3) = 16.'],
  guided:['Complete the listener so the function runs on a click.','button.addEventListener("«click»", «calculate»);','Pass the function name without brackets. calculate() would call it immediately.'],
  io:form(['width','height']),brief:'When Run code is pressed, read width and height in metres. Show the rectangle’s area followed by a space and m². For 5 and 3 show 15 m². Try changing a field and running again.',
  start:`function calculate() {\n  // Read the current values here\n}\ncalculate();`,solution:`function calculate() {\n  const w = Number(${read('width')});\n  const h = Number(${read('height')});\n  ${show}w * h + " m²";\n}\ncalculate();`,
  cases:[[5,3],[1,9],[0,4],[2.5,4]],extra:()=>[randomInt(6,18),randomInt(3,12)],answer:(a,b)=>a*b+' m²',
  hint:'Multiply before joining the unit. Copy the ² symbol from the task.',pseudo:'Read width and height\narea = width * height\nDisplay area with unit',
  scaffold:`const w = Number(${read('width')});\nconst h = /* read height */;\n${show}/* area */ + " m²";`,stretch:'In Playground, attach a click handler to a second button that calculates perimeter.',
  exam:[['Which property holds the current text in an input?','innerHTML|value|id',1,'value reflects the contents of the field.'],['Which registers the function for later use?','button.addEventListener("click", calculate())|calculate()|button.addEventListener("click", calculate)',2,'A function reference lets the browser call it later.']]
});
add({
  title:'Selection and boundaries',task:'Classify a mark',link:'2.2.1(a)',
  goal:'Use if, else if and else to select one outcome.',
  theory:['A selection checks a Boolean expression. In an if chain, only the first true branch runs. The else branch covers remaining cases.','For overlapping lower bounds, test the highest threshold first. >= includes the boundary itself. Use tests just below, on and just above a boundary.'],
  pitfall:'Two independent if statements may both run and overwrite an earlier result. Use one chain for exclusive categories.',
  bridge:['if score >= 50:','if score >= 50 then','if (score >= 50) { ... }'],
  demoIO:form(['points']),sample:[80],
  example:`const points = Number(${read('points')}); ◇ Read 80 points.
let medal = "Bronze"; ◇ Start with the fallback category.
if (points >= 80) { ◇ The test includes exactly 80, so this branch runs.
  medal = "Gold"; ◇ Replace Bronze with Gold.
} else if (points >= 60) { ◇ This branch is skipped because the first test succeeded.
  medal = "Silver"; ◇ Only scores from 60 to 79 would reach this line.
} ◇ The decision is complete.
${show}medal; ◇ The result is Gold.`,
  predict:['What medal appears for 80?','Silver|Gold|Bronze',1,'The first comparison includes equality.'],
  guided:['Include 50 in the pass category.','if (score «>=» 50) {\n  alert("Pass");\n} «else» {\n  alert("Retry");\n}','The equality part includes exactly 50.'],
  io:form(['mark']),brief:'For this fictional quiz, display Distinction for marks of 80 or more, Pass for 50 to 79, and Retry for lower marks. Inputs are integers from 0 to 100.',
  start:`const mark = Number(${read('mark')});\n`,solution:`const mark = Number(${read('mark')});\nlet grade = "Retry";\nif (mark >= 80) grade = "Distinction";\nelse if (mark >= 50) grade = "Pass";\n${show}grade;`,
  cases:[[67],[0],[49],[50],[79],[80],[100]],extra:()=>[randomInt(1,48)],answer:n=>n>=80?'Distinction':n>=50?'Pass':'Retry',
  hint:'Check 50 and 80. The highest grade must get the first chance to match.',pseudo:'IF mark >= 80 THEN Distinction\nELSE IF mark >= 50 THEN Pass\nELSE Retry',
  scaffold:`const mark = Number(${read('mark')});\nlet grade;\nif (/* top boundary */) grade = "Distinction";\nelse if (/* pass boundary */) grade = "Pass";\nelse grade = "Retry";\n${show}grade;`,stretch:'Handle marks outside the permitted range before checking the grades.',
  exam:[['Which data best test a threshold of 50?','0, 50, 100|49, 50, 51|10, 20, 30',1,'Adjacent values reveal off-by-one errors.'],['If an if chain checks >= 50 before >= 80, where does 90 go?','The first branch|The second branch|Both branches',0,'The first successful branch ends the decision.']]
});
add({
  title:'Boolean logic', task:'Check club eligibility',link:'2.1.4(b)',
  goal:'Combine comparisons with AND, OR and NOT.',
  theory:['Use && when both tests must pass, || when either is enough and ! to negate a condition. A comparison using === checks equality without converting the operands.','Parentheses show which alternatives belong together. For example, (member || guest) && paid requires payment from both groups.'],
  pitfall:'The string "no" is non-empty and therefore truthy. Compare it explicitly with "yes".',
  bridge:['age >= 16 and paid','age >= 16 AND paid','age >= 16 && paid'],
  demoIO:form(['age','pass']),sample:[17,'no'],
  example:`const age = Number(${read('age')}); ◇ Convert the age to the number 17.
const hasPass = ${read('pass')} === "yes"; ◇ Comparing no with yes gives false.
const allowed = age >= 18 || hasPass; ◇ Neither condition is true.
${show}allowed ? "Enter" : "Wait"; ◇ This short conditional expression chooses Enter for true and Wait for false.`,
  predict:['What appears for 17 and no?','Wait|Enter|true',0,'Both sides of OR are false.'],
  guided:['Require a paid member who is not suspended.','const ok = paid «&&» «!»suspended;','AND requires both tests. NOT reverses the suspension flag.'],
  io:form(['age','consent']),brief:'Display Eligible if the age is between 14 and 18 inclusive AND consent is exactly yes. Otherwise display Ineligible. All ages are whole numbers.',
  start:`const age = Number(${read('age')});\nconst consent = ${read('consent')};\n`,
  solution:`const age = Number(${read('age')});\nconst consent = ${read('consent')};\nif (age >= 14 && age <= 18 && consent === "yes") {\n  ${show}"Eligible";\n} else {\n  ${show}"Ineligible";\n}`,
  cases:[[16,'yes'],[13,'yes'],[14,'yes'],[18,'yes'],[19,'yes'],[15,'no']],extra:()=>[randomInt(14,18),'Yes'],answer:(a,c)=>a>=14&&a<=18&&c==='yes'?'Eligible':'Ineligible',
  hint:'Compare the age twice, then check the exact lower-case consent text.',pseudo:'inRange = age >= 14 AND age <= 18\nIF inRange AND consent == "yes" THEN Eligible\nELSE Ineligible',
  scaffold:`const age = Number(${read('age')});\nconst consent = ${read('consent')};\nconst inRange = /* both comparisons */;\nif (inRange && /* check consent */) {\n  // display success\n} else {\n  // display failure\n}`,stretch:'Allow a teacher to override the age rule while still requiring consent.',
  exam:[['What is !(true && false)?','false|true|undefined',1,'The inner AND is false. NOT reverses it.'],['Which expression checks that n lies outside 1 to 5?','n < 1 && n > 5|n >= 1 || n <= 5|n < 1 || n > 5',2,'Either side of the permitted interval is outside it.']]
});
add({
  title:'Switch statements', task:'Route a menu choice',link:'2.2.1(a)',
  goal:'Choose between discrete alternatives using switch, case and default.',
  theory:['A switch compares one value with each case using strict equality. A string such as "1" differs from the number 1. A matched branch continues until a break, a return or the end of the switch.','The default handles an unrecognised value. Use an if chain for ranges, such as prices over £20. A switch is convenient for fixed menu codes.'],
  pitfall:'Without break, control can fall through and execute the next case as well.',
  bridge:['match code:\n    case "A": ...','switch code:\n  case "A": ...\nendswitch','switch (code) {\n  case "A": ...; break;\n}'],
  demoIO:form(['colour']),sample:['A'],
  example:`const code = ${read('colour')}; ◇ Read the string A.
let colour; ◇ Declare a destination for the label.
switch (code) { ◇ Compare code with each literal.
  case "R": colour = "Red"; break; ◇ R does not match A.
  case "A": colour = "Amber"; break; ◇ A matches. Set Amber and leave the switch.
  default: colour = "Unknown"; ◇ Only unrecognised codes reach this fallback here.
} ◇ Resume after the selection.
${show}colour; ◇ Display Amber.`,
  predict:['What appears for code A?','Unknown|Red|Amber',2,'The matching case ends with break.'],
  guided:['Stop at the end of case A and provide a fallback.','switch (code) {\n  case "A": alert("Add"); «break»;\n  «default»: alert("Unknown");\n}','break ends the switch. default handles unmatched values.'],
  io:form(['choice']),brief:'Read choice as text. Map 1 to Play, 2 to Settings and 3 to Quit. Display Unknown for any other entry, including a blank. Practise writing a switch.',
  start:`const choice = ${read('choice')};\n`,solution:`const choice = ${read('choice')};\nlet label;\nswitch (choice) {\n  case "1": label = "Play"; break;\n  case "2": label = "Settings"; break;\n  case "3": label = "Quit"; break;\n  default: label = "Unknown";\n}\n${show}label;`,
  cases:[['1'],['2'],['3'],[''],['4'],['01']],extra:()=>[word()],answer:x=>({'1':'Play','2':'Settings','3':'Quit'})[x]||'Unknown',
  hint:'Quote the menu codes and stop each branch. 01 is a different code from 1.',pseudo:'SWITCH choice\n  CASE "1" Play\n  CASE "2" Settings\n  CASE "3" Quit\n  DEFAULT Unknown',
  scaffold:`const choice = ${read('choice')};\nlet label;\nswitch (choice) {\n  case "1": label = "Play"; break;\n  // two more cases\n  default: /* fallback */\n}\n${show}label;`,stretch:'Add a separate Help menu choice and accept a single letter as an alternative code.',
  exam:[['What matches case 2 in a JavaScript switch?','The number 2|The string "2"|Both',0,'A switch compares without converting types.'],['Which keyword normally stops fall-through?','default|break|case',1,'break exits the switch.']]
});
add({
  title:'Count-controlled loops', task:'Generate a times table',link:'2.2.1(a)',
  goal:'Trace the initial value, continuation test and update in a for loop.',
  theory:['A for loop suits a known number of repetitions. Initialisation runs once. The condition is checked before each pass. The update runs after the body.','OCR pseudocode includes the final value in a for loop. For i = 1 to 3, write i <= 3. An accumulator stores a result across passes.'],
  pitfall:'Starting at 0 and continuing through 10 gives eleven passes. Count the first and last values.',
  bridge:['for i in range(1, 4):','for i = 1 to 3','for (let i = 1; i <= 3; i++) { ... }'],
  example:`let sum = 0; ◇ Start the running total at zero.
for (let i = 1; i <= 3; i++) { ◇ The counter takes the values 1, 2 and 3.
  sum += i; ◇ The running total changes to 1, then 3, then 6.
} ◇ After the update to 4, the condition fails.
${show}sum; ◇ Display the final total once.`,
  trace:[['i','sum'],[1,1],[2,3],[3,6]],
  predict:['Which value is displayed after the loop?','3|6|10',1,'The counter values add up to 1 + 2 + 3.'],
  guided:['Visit the integers 1 to 5 inclusive, stepping by one.','for (let i = 1; i «<=» 5; i«++») {\n  alert(i);\n}','<= includes 5. ++ adds one after the body.'],
  io:form(['factor']),brief:'Display the first five multiples of factor, starting at 1 × factor. Separate them with a single space and no commas. For 3 show 3 6 9 12 15. Include zero and negative factors.',
  start:`const factor = Number(${read('factor')});\n`,solution:`const factor = Number(${read('factor')});\nlet line = "";\nfor (let i = 1; i <= 5; i++) {\n  if (i > 1) line += " ";\n  line += i * factor;\n}\n${show}line;`,
  cases:[[3],[1],[0],[-2],[12]],extra:()=>[randomInt(13,58)],answer:n=>[1,2,3,4,5].map(i=>n*i).join(' '),
  hint:'Put a space before each product except the first. Append to the line inside the loop.',pseudo:'line = ""\nFOR i = 1 TO 5\n  IF i > 1 THEN append a space\n  Append i * factor\nNEXT i\nDisplay line',
  scaffold:`const factor = Number(${read('factor')});\nlet line = "";\nfor (let i = 1; /* test */; i++) {\n  if (i > 1) line += " ";\n  line += /* product */;\n}\n${show}line;`,stretch:'Add a second input so the user chooses how many multiples to show.',
  exam:[['How often does for (let i=0; i<4; i++) run its body?','3|5|4',2,'The body runs for 0, 1, 2 and 3.'],['Where should a running total normally be initialised?','Before the loop|At the start of every pass|After the loop',0,'Initialising inside the loop would lose earlier values.']]
});
add({
  title:'Condition-controlled loops',task:'Model a savings account',link:'2.2.1(a)',
  goal:'Use a while loop that makes progress towards a stopping condition.',
  theory:['A while loop tests before running, so its body may execute zero times. A do…while loop tests afterwards and always executes at least once.','OCR do…until stops when its condition becomes true. JavaScript do…while continues while its condition is true. Invert the test when translating between them.'],
  pitfall:'Every pass must move towards termination. A zero deposit cannot grow a balance towards a higher target.',
  bridge:['while balance < goal:','while balance < goal','while (balance < goal) { ... }'],
  example:`let balance = 5; ◇ Begin with £5.
let weeks = 0; ◇ No deposits have been made yet.
while (balance < 16) { ◇ Keep saving while below £16.
  balance += 4; ◇ Balances after each deposit are 9, 13 and 17.
  weeks++; ◇ Count once per deposit.
} ◇ At £17 the continuation test is false.
${show}weeks; ◇ Three deposits were necessary.`,
  trace:[['weeks','balance'],[0,5],[1,9],[2,13],[3,17]],
  predict:['What number of weeks appears?','2|3|4',1,'Two deposits reach only £13. The third reaches £17.'],
  guided:['Keep adding 5 until the balance reaches or exceeds 30.','«while» (balance «<» 30) {\n  balance += 5;\n}','Stop as soon as the target is reached.'],
  io:form(['saved','target','weekly']),brief:'Show how many weekly deposits are needed to reach or exceed target, starting with saved. All values are whole pounds and weekly is positive. If the target is already met show 0.',
  start:`let saved = Number(${read('saved')});\nconst target = Number(${read('target')});\nconst weekly = Number(${read('weekly')});\n`,
  solution:`let saved = Number(${read('saved')});\nconst target = Number(${read('target')});\nconst weekly = Number(${read('weekly')});\nlet weeks = 0;\nwhile (saved < target) {\n  saved += weekly;\n  weeks++;\n}\n${show}weeks;`,
  cases:[[10,25,5],[4,18,5],[20,20,2],[25,10,1],[0,1,9]],extra:()=>[3,randomInt(30,110),7],answer:(s,t,w)=>Math.max(0,Math.ceil((t-s)/w)),
  hint:'If the starting balance already meets the target, the loop must be skipped.',pseudo:'weeks = 0\nWHILE saved < target\n  Add weekly to saved\n  Add 1 to weeks\nENDWHILE\nDisplay weeks',
  scaffold:'// Keep the three input lines from the starter.\nlet weeks = 0;\nwhile (/* still below target */) {\n  // update saved and weeks\n}\n'+show+'weeks;',stretch:'Add a check for weekly deposits of zero or less and explain why it matters.',
  exam:[['Which loop always runs at least once?','while|do…while|Every for loop',1,'A post-condition loop tests after the first pass.'],['Translate until x >= 10 into a continuation test.','x < 10|x >= 10|x > 10',0,'Continue while the stopping condition is false.']]
});
add({
  title:'Strings and substrings',task:'Generate a username',
  goal:'Use zero-based positions and distinguish a length from an end index.',
  theory:['A string is a sequence of characters. In simple English text the first character is at index 0 and the final one at length - 1. Methods such as toLowerCase() return a new string.','OCR substring(start, count) takes a character count. JavaScript substring(start, end) excludes the end position. For three characters starting at index 2 use substring(2, 5).'],
  pitfall:'In JavaScript substring(2, 3) extracts one character. The end index is excluded.',
  bridge:['s[2:5]','s.substring(2, 3)','s.substring(2, 5)'],
  example:`const code = "CSB427"; ◇ The positions are C at 0, S at 1, B at 2, 4 at 3, 2 at 4 and 7 at 5.
const part = code.substring(2, 5); ◇ Take positions 2, 3 and 4, giving B42.
${show}part.toLowerCase(); ◇ Convert the extracted string to b42.`,
  predict:['Which result appears?','b427|sb4|b42',2,'The end index 5 is excluded.'],
  guided:['Take three characters starting at index 4.','const part = text.substring(«4», «7»);','Add the count to the starting position to find the exclusive end.'],
  io:form(['first','last']),brief:'Build a fictional username from the first character of first and the first four characters of last. Use lower case throughout. If last is shorter, use all of it. Both names are non-empty.',
  start:`const first = ${read('first')};\nconst last = ${read('last')};\n`,
  solution:`const first = ${read('first')};\nconst last = ${read('last')};\nconst alias = first[0] + last.substring(0, 4);\n${show}alias.toLowerCase();`,
  cases:[['Ada','Lovelace'],['Lin','Wu'],['B','BELL'],['Kira','Liang']],extra:()=>[word(),word()],answer:(f,l)=>(f[0]+l.slice(0,4)).toLowerCase(),
  hint:'Use index 0 for the initial. Apply lower case to the combined name.',pseudo:'initial = first.substring(0, 1)\nprefix = last.substring(0, 4)\nDisplay lower case of initial + prefix',
  scaffold:'// Keep the starter inputs.\nconst alias = first[0] + last.substring(/* start, end */);\n'+show+'/* lower-case alias */;',stretch:'Add the length of the full surname as a suffix.',
  exam:[['For s = "Planet", what is s.length?','5|6|7',1,'The six characters have indices 0 to 5.'],['What does "Planet".substring(1, 4) return?','lan|lane|Pla',0,'Take indices 1, 2 and 3.']]
});
add({
  title:'One-dimensional arrays',task:'Count qualifying scores',link:'1.4.2(a)',
  goal:'Traverse an array and count elements that meet a condition.',
  theory:['An array stores a sequence of values. The first item is at index 0. A list with length n has a final index of n - 1. An empty list has length zero.','Use a counter for how many items qualify and a total for the sum of their values. In a function, return sends the answer back to the caller. The lab calls your function with a fresh array each time.'],
  pitfall:'A return inside the loop can stop the search after only one item. Finish the traversal first.',
  bridge:['for i in range(len(a)):','for i = 0 to n - 1','for (let i = 0; i < a.length; i++) { ... }'],
  demoIO:fn('countHigh','scores'),sample:[[6,9,8]],
  example:`function countHigh(scores) { ◇ Receive an array such as [6, 9, 8].
  let count = 0; ◇ No values have qualified yet.
  for (let i = 0; i < scores.length; i++) { ◇ Visit indices 0, 1 and 2.
    if (scores[i] >= 8) count++; ◇ 6 fails, 9 passes and 8 passes.
  } ◇ All three entries have now been checked.
  return count; ◇ Send the number 2 to the caller.
} ◇ The lab displays the returned number.`,
  trace:[['i','scores[i]','count'],[0,6,0],[1,9,1],[2,8,2]],
  predict:['What does countHigh([6, 9, 8]) return?','17|2|3',1,'Two values reach the threshold. The function counts them.'],
  guided:['Visit each index exactly once.','for (let i = «0»; i < scores.«length»; i++) {\n  total += scores[i];\n}','Indices start at zero and the test excludes the length itself.'],
  io:fn('passes','scores'),brief:'Complete passes(scores). Return the number of marks that are at least 50. An empty array must return the number 0. The lab supplies the array.',
  solution:`function passes(scores) {\n  let count = 0;\n  for (let i = 0; i < scores.length; i++) {\n    if (scores[i] >= 50) count++;\n  }\n  return count;\n}`,
  cases:[[[49,50,71]],[[]],[[50]],[[0,20]],[[80,90,99,100]]],extra:()=>[Array.from({length:7},()=>randomInt(32,66))],answer:a=>a.filter(n=>n>=50).length,
  hint:'Count qualifying entries one at a time. Include exactly 50.',pseudo:'count = 0\nFOR each score\n  IF score >= 50 THEN increment count\nRETURN count',
  scaffold:'function passes(scores) {\n  let count = 0;\n  for (const mark of scores) {\n    // check mark and update count\n  }\n  return count;\n}',stretch:'Return the percentage passing and handle an empty list explicitly.'
  ,exam:[['What is the final valid index of a 12-item array?','12|11|10',1,'The first index is zero.'],['What should passes([]) return?','undefined|1|0',2,'The loop is skipped and the initial count survives.']]
});
add({
  title:'Two-dimensional arrays',task:'Count free seats',link:'1.4.2(a)',
  goal:'Use nested loops to inspect every cell in a grid.',
  theory:['A two-dimensional array is represented by an array of rows. grid[r][c] selects row r, then column c. The top-left entry is grid[0][0].','The outer loop selects a row. The inner loop visits its cells. grid[r].length lets rows differ in length. A full traversal visits each cell once.'],
  pitfall:'Using grid.length for the inner loop only happens to work on a square grid.',
  bridge:['grid[r][c]','grid[r, c]','grid[r][c]'],
  demoIO:fn('total','grid'),sample:[[[2,4],[3,1]]],
  example:`function total(grid) { ◇ Receive two rows, [2, 4] and [3, 1].
  let sum = 0; ◇ Start a single total for the whole grid.
  for (let r = 0; r < grid.length; r++) { ◇ Choose the next row.
    for (let c = 0; c < grid[r].length; c++) { ◇ Visit each column of that row.
      sum += grid[r][c]; ◇ The total changes to 2, 6, 9 and 10.
    } ◇ Move to the next column, if there is one.
  } ◇ Move to the next row.
  return sum; ◇ Return 10 only after both loops finish.
} ◇ End the function.`,
  trace:[['r','c','sum'],[0,0,2],[0,1,6],[1,0,9],[1,1,10]],
  predict:['What is grid[1][0] in the example?','4|2|3',2,'The second row starts with 3.'],
  guided:['Read the third cell of the second row.','const seat = grid[«1»][«2»];','Subtract one from each position to obtain a zero-based index.'],
  io:fn('freeSeats','grid'),brief:'In the seating grid, 0 means free and 1 means occupied. Return the number of free seats across every row. A row or the entire grid may be empty. Rows can have different lengths.',
  solution:`function freeSeats(grid) {\n  let free = 0;\n  for (let r = 0; r < grid.length; r++) {\n    for (let c = 0; c < grid[r].length; c++) {\n      if (grid[r][c] === 0) free++;\n    }\n  }\n  return free;\n}`,
  cases:[[[[1,0,1],[0,0,1]]],[[[1]]],[[[0,0],[],[0]]],[[]],[[[0],[1,0,1,0]]]],extra:()=>[Array.from({length:3},()=>Array.from({length:4},()=>randomInt(0,1)))],answer:g=>g.flat().filter(x=>x===0).length,
  hint:'Count the zeros. Use the length of the current row for the inner loop.',pseudo:'free = 0\nFOR each row\n  FOR each seat in row\n    IF seat == 0 THEN increment free\nRETURN free',
  scaffold:'function freeSeats(grid) {\n  let free = 0;\n  for (const row of grid) {\n    for (const seat of row) {\n      // update free\n    }\n  }\n  return free;\n}',stretch:'Return the zero-based index of the row with the most free seats.',
  exam:[['Which expression gives the number of cells in row r?','grid[r].length|grid.length|grid.length[r]',0,'Each row is itself an array.'],['How many cells are tested in a complete 4 by 7 traversal?','11|28|49',1,'There are seven checks for each of four rows.']]
});
add({
  title:'Functions and parameters',task:'Write a reusable price calculator',link:'2.2.1(d)',
  goal:'Pass arguments into a function and return a reusable result.',
  theory:['A parameter is a local name in the definition. An argument is the actual value supplied by the caller. A function can be called repeatedly with different arguments.','return sends a value back and ends the current call. A procedure performs an action such as updating a page. In JavaScript a function without an explicit return value produces undefined.'],
  pitfall:'Displaying a value does not return it to the caller. Return the number so it can be used in another calculation.',
  bridge:['def double(x):\n    return x * 2','function double(x)\n  return x * 2\nendfunction','function double(x) {\n  return x * 2;\n}'],
  demoIO:fn('lineCost','price','quantity'),sample:[6,4],
  example:`function lineCost(price, quantity) { ◇ A call with arguments 6 and 4 binds price to 6 and quantity to 4.
  const subtotal = price * quantity; ◇ Multiply to get 24. The local value exists for this call.
  return subtotal; ◇ Pass 24 back to the calling code.
} ◇ The lab shows the returned value.`,
  predict:['What would lineCost(6, 4) + 2 evaluate to?','24|26|242',1,'The function returns the number 24. Adding two gives 26.'],
  guided:['Complete a function that returns the square of n.','«function» square(n) {\n  «return» n * n;\n}','The caller needs the calculated value.'],
  io:fn('priceFor','price','quantity','delivery'),brief:'Return the total for quantity items at the given unit price plus a single delivery charge. For zero items return 0, even if delivery is supplied. Prices are numeric and quantities are non-negative integers.',
  solution:`function priceFor(price, quantity, delivery) {\n  if (quantity === 0) return 0;\n  return price * quantity + delivery;\n}`,
  cases:[[7,3,2],[2.5,4,0],[4,0,8],[0,3,2]],extra:()=>[randomInt(1,15),randomInt(2,12),5],answer:(p,n,d)=>n?p*n+d:0,
  hint:'Handle the empty order first. Check that delivery is added only once.',pseudo:'IF quantity == 0 THEN RETURN 0\nRETURN price * quantity + delivery',scaffold:'function priceFor(price, quantity, delivery) {\n  if (/* no items */) return 0;\n  return /* total */;\n}',stretch:'Add a fourth parameter for a discount percentage applied before delivery.',
  exam:[['In lineCost(6, 4), what is 6?','An argument|A parameter name|A field ID',0,'The value 6 is passed into the parameter price.'],['Why return a numeric value?','To display an alert automatically|So another calculation can use it|To register a click',1,'A returned number can take part in an expression.']]
});
add({
  title:'Local and global scope',task:'Repair a scoring system',link:'2.2.1(c)',
  goal:'Trace which binding a statement reads and which one it changes.',
  theory:['A global variable belongs to the outer script. A parameter or a variable declared inside a function is local to that call. let and const also respect the surrounding block.','A local declaration can hide an outer name. This is called shadowing. Passing values into a function and returning its result reduces unintended changes to shared state.'],
  pitfall:'The caller must use the returned value. Calling a function and discarding its return will leave the caller’s score unchanged.',
  bridge:['def boost(score):\n    return score + 2','function boost(score)\n  return score + 2\nendfunction','function boost(score) {\n  return score + 2;\n}'],
  example:`let score = 10; ◇ This score belongs to the surrounding script.
function bonus(score) { ◇ The parameter creates a separate local score.
  score += 3; ◇ Only the local value becomes 13.
  return score; ◇ Send the number 13 back to the caller.
} ◇ The local score goes out of scope.
const updated = bonus(score); ◇ The return value is saved in updated.
${show}score + "/" + updated; ◇ The original is still 10. The new result is 13.`,
  predict:['Which pair appears in the result?','13/13|10/10|10/13',2,'The parameter shadows the outer name, leaving the original unchanged.'],
  guided:['Keep the new value by assigning the result back to score.','«score» = «bonus»(score);','The call returns the new value. The assignment keeps it.'],
  io:fn('roundScore','start','changes'),brief:'Repair roundScore(start, changes). Each array item changes the score by that amount. Return the final score including the starting value. An empty round leaves the starting score unchanged.',
  start:'function roundScore(start, changes) {\n  let score = start;\n  for (const change of changes) {\n    let score = change;\n  }\n  return score;\n}',
  solution:'function roundScore(start, changes) {\n  let score = start;\n  for (const change of changes) {\n    score += change;\n  }\n  return score;\n}',
  cases:[[10,[3,-2]],[7,[]],[0,[-1,-3]],[8,[1,1,1]]],extra:()=>[randomInt(2,15),[4,-7,randomInt(4,12)]],answer:(s,a)=>a.reduce((t,x)=>t+x,s),
  hint:'The loop declares a second score. Update the existing variable instead.',pseudo:'score = start\nFOR each change\n  score = score + change\nRETURN score',scaffold:'function roundScore(start, changes) {\n  let score = start;\n  for (const change of changes) {\n    score /* update this binding */;\n  }\n  return score;\n}',stretch:'Keep the score at or above zero after each change. Explain why clamping only the final answer can differ.',
  exam:[['Which declaration is limited to its surrounding block?','A global variable|let inside the block|A form ID',1,'let has block scope.'],['Why prefer local variables for temporary totals?','They reduce accidental shared changes|They persist across calls|They never need initialisation',0,'Local state is isolated to its call or block.']]
});
add({
  title:'Validation and processing',task:'Validate a registration form',link:'1.3.4(d)',
  goal:'Validate input in the browser and explain why the server must check it again.',
  theory:['Validation checks whether data satisfies rules. It cannot prove the input is true. A presence check rejects blanks, a type check rejects unsuitable values and a range check limits permitted values.','Client-side checks give immediate feedback and can avoid unnecessary requests. The server must independently enforce the rules because it may receive data without the page’s checks. The lab simulates the client only.'],
  pitfall:'Number("") is zero. Check trimmed text before conversion. parseInt("12x") would accept a numeric prefix.',
  bridge:['s.strip() == ""','length of trimmed input == 0','s.trim() === ""'],
  demoIO:form(['days']),sample:['2.5'],
  example:`const raw = ${read('days')}.trim(); ◇ Remove outer whitespace.
const days = Number(raw); ◇ Convert 2.5 to a number.
const ok = raw !== "" && Number.isInteger(days) ◇ The integer test fails for a fractional value.
  && days >= 1 && days <= 7; ◇ A whole number must also fit the permitted interval.
${show}ok ? "Valid" : "Invalid"; ◇ Display Invalid for the starting example.`,
  predict:['What appears when the entry is 2.5?','Invalid|Valid|2',0,'A value can be in range and still fail a type rule.'],
  guided:['Remove surrounding spaces and test for a whole number.','const n = Number(raw.«trim»());\nconst whole = Number.«isInteger»(n);','trim removes outer whitespace. isInteger rejects NaN and fractions.'],
  io:form(['alias','age']),brief:'A fictional registration requires a trimmed alias at least three characters long and a whole-number age from 16 to 19 inclusive. Accept numeric text after conversion. Display Valid or Invalid.',
  start:`const alias = ${read('alias')}.trim();\nconst age = Number(${read('age')});\n`,
  solution:`const alias = ${read('alias')}.trim();\nconst age = Number(${read('age')});\nconst ok = alias.length >= 3 && Number.isInteger(age)\n  && age >= 16 && age <= 19;\n${show}ok ? "Valid" : "Invalid";`,
  cases:[['Sky','16'],['Blue','19'],[' Al ','18'],['   ','17'],['Kai','15'],['Ray','20'],['Kit','17.5'],['Fox','18x'],['Fox','']],extra:()=>[word(),String(randomInt(16,19))],
  answer:(x,y)=>x.trim().length>=3&&Number.isInteger(Number(y))&&+y>=16&&+y<=19?'Valid':'Invalid',
  hint:'Remove outer spaces before measuring length. Check the age is an integer as well as in range.',pseudo:'Trim alias\nConvert age\nCheck length, whole number and both bounds\nDisplay Valid only if every check passes',
  scaffold:'// Keep the two starter lines.\nconst longEnough = alias.length >= 3;\nconst ageOK = /* integer and range checks */;\n'+show+'longEnough && ageOK ? "Valid" : "Invalid";',stretch:'Explain which check would require server data to establish whether an alias has already been taken.',
  exam:[['What is a benefit of checking the form in the browser?','Proves identity|Immediate feedback|Guarantees correct data',1,'The user can correct an error before a network request.'],['Why validate again on the server?','The client cannot compare numbers|It makes invalid ages true|Requests may arrive without client checks',2,'The server is responsible for enforcing its rules independently.']]
});
add({
  title:'Debugging and tracing',task:'Repair a maximum search',link:'2.2.1(e)',
  goal:'Use a trace to diagnose a logic error and select revealing test data.',
  theory:['A syntax error prevents parsing. A runtime error occurs during execution. A logic error can produce a plausible but wrong value. Compare expected and actual results using small, revealing inputs.','A breakpoint pauses execution. Step over a line and inspect watched variables. A trace table records the same changes by hand. In a maximum search the stored best value must always come from the values seen so far.'],
  pitfall:'Starting a maximum at zero fails on all-negative lists. A test containing only positive numbers can hide this fault.',
  bridge:['best = values[0]','best = values[0]','let best = values[0];'],
  demoIO:fn('minimum','values'),sample:[[7,2,4]],
  example:`function minimum(values) { ◇ The input is a non-empty list.
  let best = values[0]; ◇ Start with a real value, 7.
  for (let i = 1; i < values.length; i++) { ◇ Check the remaining indices, 1 and 2.
    if (values[i] < best) best = values[i]; ◇ 2 replaces 7. 4 does not replace 2.
  } ◇ Every value has been considered.
  return best; ◇ The smallest value is 2.
} ◇ End of the search.`,
  trace:[['i','values[i]','best'],[0,7,7],[1,2,2],[2,4,2]],
  predict:['How many times does the if body replace best for [7, 2, 4]?','0|1|2',1,'Only 2 is below the best value at the time of comparison.'],
  guided:['Visit indices 1 to the final index, excluding the array length.','for (let i = «1»; i «<» values.length; i++) {\n  // compare\n}','The first item was already used. The final valid index is length minus one.'],
  io:fn('maximum','values'),brief:'The starter contains three logic errors. Repair maximum(values) so it returns the largest number in any non-empty array, including one-item and all-negative lists. Try the supplied code before editing.',
  start:'function maximum(values) {\n  let best = 0;\n  for (let i = 1; i < values.length - 1; i++) {\n    if (values[i] < best) best = values[i];\n  }\n  return best;\n}',
  solution:'function maximum(values) {\n  let best = values[0];\n  for (let i = 1; i < values.length; i++) {\n    if (values[i] > best) best = values[i];\n  }\n  return best;\n}',
  cases:[[[4,9,2]],[[-7,-3,-9]],[[7]],[[2,3,10]],[[9,2,1]],[[4,4,4]]],extra:()=>[[randomInt(-100,-25),-15,randomInt(-14,-1)]],answer:a=>Math.max(...a),
  hint:'Inspect the initial value, the last index visited and the direction of the comparison.',pseudo:'best = first value\nFOR each remaining value\n  IF value > best THEN best = value\nRETURN best',scaffold:'function maximum(values) {\n  let best = values[0];\n  for (let i = 1; /* fix limit */; i++) {\n    if (/* larger */) best = values[i];\n  }\n  return best;\n}',stretch:'Change the function to return the first index of the maximum. Try repeated maximum values.',
  exam:[['Which test exposes a maximum incorrectly initialised to 0?','[3, 1]|[-5, -2]|[0, 1]',1,'Zero would beat both real values.'],['Which IDE feature pauses execution at a chosen line?','Breakpoint|Syntax highlighting|Autocomplete',0,'A breakpoint lets you inspect variables at that point.']]
});
// The final six criteria each award one practical mark for a group of behaviours.
const bookingTests = [
  ['Input', ['1','3',' 2 '], 'Read the current field, allowing outer spaces.'],
  ['Processing', ['4','7','9'], 'Multiply each quantity by £5. Keep the numbers numeric until the end.'],
  ['Selection', ['10','11','20'], 'Subtract £4 once for each booking of 10 or more. Include exactly 10.'],
  ['Iteration', ['2,10,5','10,10','1, 2, 3, 4'], 'Reset the line price each time. Add each discounted amount to a running total.'],
  ['Validation', ['',' ','0','-1','3.5','1,,2','4,0','3,x','21','10,'], 'Check every entry. A single invalid quantity invalidates the whole order.'],
  ['Output', ['1,1','20,20,1','10,2,10'], 'Display one pound sign followed by the total for all groups.']
];
function bookingTotal(s) {
  const q = s.split(',').map(Number);
  if (!q.every(n=>Number.isInteger(n) && n>=1 && n<=20)) return 'Invalid';
  return '£' + q.reduce((t,n)=>t+n*5-(n>=10?4:0),0);
}
add({
  title:'Cinema booking system',task:'Calculate a group booking',link:'1.3.4(d) · 2.2.1(a)',
  goal:'Combine input, validation, selection and iteration in one tested program.',
  theory:['Break the job into steps. Split the field into entries, validate each entry, calculate each line price, accumulate a total and finally display one outcome. A function can return early when an invalid value appears.','Try a single booking, the discount boundary, several bookings and an invalid value in the middle. A real booking server would verify quantities, availability and prices again. Each of six groups of tests is worth one practical mark.'],
  pitfall:'The discount belongs to each individual booking. Two bookings of five do not earn a discount.',
  bridge:['parts = text.split(",")','Separate text at each comma','const parts = text.split(",");'],
  demoIO:form(['bags']),sample:['2,4'],
  example:`function cost(text) { ◇ This different example prices bags of fruit at £3 per bag.
  let total = 0; ◇ Start with an empty bill.
  for (const part of text.split(",")) { ◇ "2,4" becomes the strings "2" and "4".
    const n = Number(part); ◇ Convert the current item before using it.
    if (!Number.isInteger(n) || n < 1) return "Invalid"; ◇ Reject a bad entry before adding it.
    total += n * 3; ◇ The running cost becomes 6 and then 18.
  } ◇ Continue until all entries have been priced.
  return "£" + total; ◇ Format the amount once at the end.
} ◇ This function can be reused with another input.
${show}cost(${read('bags')}); ◇ Read the field and put the returned message in the paragraph.`,
  trace:[['part','n','total'],['"2"',2,6],['"4"',4,18]],
  predict:['What will the fruit example display for 2,0,4?','£18|£6|Invalid',2,'The zero causes an immediate return from cost.'],
  guided:['Split the input and accumulate a £3 charge for each item.','for (const part of text.«split»(",")) {\n  total «+=» Number(part) * 3;\n}','split creates an array. += keeps earlier line totals.'],
  io:form(['orders']),brief:'Read orders, a comma-separated list of cinema bookings. Each entry must convert to a whole number from 1 to 20 inclusive. Allow surrounding spaces. If any entry is blank or invalid, display Invalid. Tickets cost £5. Subtract £4 once per booking of at least 10 tickets. Display the combined total as whole pounds, such as £81 for 2,10,5.',
  start:`const orders = ${read('orders')};\n// Check each booking and display a single result.\n`,
  solution:`function bill(text) {\n  let total = 0;\n  for (const part of text.split(",")) {\n    const n = Number(part);\n    if (!Number.isInteger(n) || n < 1 || n > 20) {\n      return "Invalid";\n    }\n    let cost = n * 5;\n    if (n >= 10) cost -= 4;\n    total += cost;\n  }\n  return "£" + total;\n}\n${show}bill(${read('orders')});`,
  cases:bookingTests.flatMap(([,set])=>set.map(s=>[s])),extra:()=>[[randomInt(1,9),randomInt(10,20),randomInt(1,20),randomInt(1,20)].join(',')],answer:bookingTotal,
  hint:'Try 9, 10 and 11 individually. Then check 5,5 and 10,10. Only the last of those pairs earns two discounts.',
  pseudo:'total = 0\nFOR each entry in orders\n  Convert and validate or return Invalid\n  cost = quantity * 5\n  IF quantity >= 10 THEN cost = cost - 4\n  total = total + cost\nRETURN formatted total',
  scaffold:`function bill(text) {\n  let total = 0;\n  for (const part of text.split(",")) {\n    const n = Number(part);\n    // Validate n, then calculate and add this line\n  }\n  return "£" + total;\n}\n${show}bill(${read('orders')});`,
  stretch:'Add a separate optional £2 booking fee, applied once per order. Explain which calculation the server must repeat.',
  exam:[['What total should orders 9,10 produce?','£91|£87|£95',0,'Nine tickets cost £45 and ten cost £46.'],['Which test checks rejection of an invalid middle booking?','10,10|1,0,2|20',1,'The valid outer entries must not hide the invalid zero.']]
});

// Short definitions are kept beside the lesson data so they can be searched too.
const terms = [
  [['DOM','The browser’s tree of objects representing a page.'],['Property','A named value belonging to an object, such as textContent.']],
  [['Element','An HTML building block such as a paragraph.'],['Selector','A pattern specifying which elements a CSS rule applies to.']],
  [['Output','Information produced by a program for a user or another system.'],['Dialogue','A window that displays a message or asks for a response.']],
  [['Binding','An association between a name and a value.'],['Assignment','Storing the result of an expression in a named destination.']],
  [['Casting','Converting a value from one data type to another.'],['Concatenation','Joining strings in sequence.']],
  [['Quotient','The whole groups counted by DIV for positive integers.'],['Remainder','The amount left after taking out complete groups.']],
  [['Event','Something that happens, such as a click or a key press.'],['Handler','A function invoked in response to an event.']],
  [['Selection','Choosing a path through a program according to a condition.'],['Boundary','A point where the required behaviour changes.']],
  [['Boolean','A value that is either true or false.'],['Negation','Reversing a Boolean result with NOT, written ! in JavaScript.']],
  [['Case','A possible match for the value being tested.'],['Fall-through','Continuing from a matching case into the next branch.']],
  [['Iteration','Repeating a set of instructions.'],['Accumulator','A variable that combines successive values into a running result.']],
  [['Pre-condition loop','A loop that checks its condition before executing its body.'],['Termination','The point at which execution stops.']],
  [['Index','A position in a sequence, counted from zero in JavaScript.'],['Substring','A consecutive section of a string.']],
  [['Traversal','Visiting the elements of a data structure in order.'],['Counter','A variable that records how often an event occurs.']],
  [['Nested loop','A loop inside another loop.'],['Row','An inner array that contains a sequence of cells.']],
  [['Parameter','A name in a subroutine definition that receives an input.'],['Argument','A value supplied to a subroutine when it is called.']],
  [['Scope','The region of a program in which a name is accessible.'],['Shadowing','An inner declaration hiding a name in an outer scope.']],
  [['Client','Here, the web browser running the user interface.'],['Server','A system that receives requests and enforces the application’s rules.']],
  [['Trace','A record of program state as instructions execute.'],['Logic error','A mistake that causes a running program to produce an unintended result.']],
  [['Decomposition','Breaking a problem into smaller, manageable parts.'],['Test case','Specific input paired with an expected outcome.']]
];
lessons.forEach((lesson,i)=>lesson.terms=terms[i]);
