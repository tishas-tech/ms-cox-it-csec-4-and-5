// Sections 6, 7 and 8
L("6.1", "Database concepts and terminology", [1, 2], 3, {
  out: ["Explain the purpose of a database", "Use the terms table, record, field and key correctly", "Select data types and identify keys"],
  start: "Ask students to find one classmate's emergency contact in a pile of 100 paper forms, then discuss how a phone's contact list does it.",
  res: "Printed sample tables, key identification worksheet",
  s: [
    ["What is a database?", "list", ["An organised repository of related data", "Made up of one or more linked tables", "Searches, sorts and updates quickly", "Reduces repeated data", "Allows many users to share the same data"], "A database management system is the software; the database is the data it manages."],
    ["The parts of a table", "terms", [["Table (relation)", "A set of data about one kind of thing, such as members"], ["Record (row, tuple)", "All the data about one member"], ["Field (column, attribute)", "One item of data, such as surname"], ["Data type", "The kind of data a field holds"]], "Point to a row for a record and a column for a field."],
    ["Keys", "table", [["Key", "Meaning", "Example"], ["Primary", "Uniquely identifies each record", "MemberID"], ["Candidate", "Could serve as the primary key", "MemberID, Email"], ["Alternate", "A candidate key that was not chosen", "Email"], ["Secondary", "Used to search; need not be unique", "Surname"], ["Foreign", "A primary key from another table, used to link", "MemberID in Loans"], ["Composite", "Two or more fields together form the key", "MemberID + BookID"]], "Surname is a poor primary key because two members can share it."],
    ["Common data types", "table", [["Type", "Use for"], ["Text (string)", "Names, phone numbers, codes"], ["Number", "Values used in calculations"], ["Currency", "Money"], ["Date/Time", "Dates and times"], ["Yes/No (Boolean)", "One of two answers"]], "Phone numbers are text because we never add them and leading zeros matter."]
  ],
  act: ["Key hunters", ["Study two printed tables for a video-game club: Members and Loans.", "Label a record, a field and the data type of each column.", "Identify primary, candidate, secondary and foreign keys.", "Explain what would happen if two members had the same ID."], "Annotated tables"],
  sup: "Provide a key-definition strip.", ext: "Find a table that needs a composite key and explain why.",
  q: [["A row in a table is a", ["field", "key", "record", "form"], 2, "It holds all the data about one item."], ["Which is the best primary key for students?", ["Student ID", "First name", "Age", "Form class"], 0, "It is unique to each student."], ["A foreign key is used to", ["delete a table", "sort in colour", "set a password", "link two tables"], 3, "It matches a primary key in another table."], ["The best data type for a telephone number is", ["currency", "text", "yes/no", "date"], 1, "It is not used in calculations."]],
  w: [["Distinguish between a primary key and a foreign key.", 2, "A primary key uniquely identifies a record in its table (1); a foreign key is a field that matches the primary key of another table (1)."], ["State suitable data types for Surname, DateJoined, FeePaid and Balance.", 4, "Text (1); Date/Time (1); Yes/No (1); Currency (1)."]],
  hw: "Design a table for a pet clinic with six fields, data types and a primary key."
});

L("6.2", "Creating tables and relationships", [3], 5, {
  out: ["Create tables with at least three data types", "Enter 25 records and modify a table structure", "Establish one-to-one and one-to-many relationships"],
  start: "Show one table where a customer's address is repeated for every order. The customer moves. Ask how many rows must be changed.",
  res: "Database software, field specification sheet, data file of invented records",
  s: [
    ["Creating a table", "steps", [["Design View", "Type the field names"], ["Data types", "Choose at least three different types"], ["Primary key", "Set it on the unique field"], ["Save and enter", "Name the table, then add records"]], "The syllabus expects at least 25 records."],
    ["Changing the structure", "table", [["Change", "Watch out for"], ["Add a field", "Existing records will be blank"], ["Delete a field", "Its data is lost"], ["Change a data type", "Data that does not fit may be lost"], ["Change field size", "Longer entries may be cut"]], "Back up before changing a table that contains data."],
    ["Relationships", "table", [["Type", "Meaning", "Example"], ["One-to-one", "One record matches one record", "Student and locker"], ["One-to-many", "One record matches many records", "Member and loans"]], "The 'one' side uses the primary key; the 'many' side uses the foreign key."],
    ["Joining two tables", "steps", [["Open", "Database Tools, then Relationships"], ["Add", "Add both tables"], ["Drag", "Primary key on to foreign key"], ["Enforce", "Tick referential integrity"]], "Both fields need the same data type. Referential integrity stops a loan being recorded for a member who does not exist."],
    ["Example design: equipment club", "table", [["Members", "Loans"], ["MemberID (primary key, text)", "LoanID (primary key, autonumber)"], ["Surname (text)", "MemberID (foreign key, text)"], ["DateJoined (date/time)", "Item (text)"], ["FeePaid (yes/no)", "Deposit (currency)"]], "One member can have many loans."]
  ],
  act: ["Build the club database", ["Create Members and Loans from the specification.", "Set primary keys and data types.", "Enter or import 25 member records and 30 loans.", "Add an Email field to Members.", "Create a one-to-many relationship with referential integrity, then test it with an invalid MemberID."], "Database with two related tables"],
  sup: "Import the records rather than typing them.", ext: "Add a third table for Equipment and link it to Loans.",
  q: [["One teacher teaches many classes. The relationship is", ["one-to-one", "one-to-many", "none", "primary"], 1, "One record links to several."], ["To link two tables, the matching fields must have", ["the same colour", "the same record", "different types", "the same data type"], 3, "Values cannot be matched otherwise."], ["Referential integrity prevents", ["records that refer to a missing record", "printing", "sorting", "large fonts"], 0, "Every foreign key must match a primary key."], ["Deleting a field from a table", ["has no effect", "adds records", "removes its data", "creates a form"], 2, "All values in the field are lost."]],
  w: [["Explain why customer details and orders should be stored in separate tables.", 3, "Avoids repeating data (1); updates are made once (1); reduces inconsistency or saves storage (1)."], ["Describe the steps to create a one-to-many relationship.", 4, "Open Relationships (1); add both tables (1); drag the primary key to the foreign key (1); enforce integrity and create (1)."]],
  hw: "Draw the table designs for a library: Books, Members and Loans. Mark all keys and relationships."
});

L("6.3", "Queries", [4], 4, {
  out: ["Create select queries with one or more criteria", "Use relational and logical operators", "Create a calculated field"],
  start: "Play 'stand up if': stand if you take the bus; stand if you take the bus AND have a sister; stand if you take the bus OR a taxi. Compare the numbers standing.",
  res: "Database from the previous lesson, query challenge sheet",
  s: [
    ["What a query does", "steps", [["Choose tables", "Where is the data?"], ["Choose fields", "What should be shown?"], ["Set criteria", "Which records qualify?"], ["Run", "Check that the result makes sense"]], "A query asks a question. It does not change the data in the tables."],
    ["Operators in criteria", "table", [["Criterion", "Finds"], ["\"Arima\"", "Text equal to Arima"], [">=50", "50 or more"], ["<>\"Arima\"", "Anything except Arima"], ["Between 10 And 20", "From 10 to 20 inclusive"], ["#01/09/2026#", "That date"], ["Yes", "Ticked Yes/No fields"]], "Text goes in quotation marks; dates go between # signs."],
    ["AND and OR", "table", [["Meaning", "In the design grid"], ["AND: both must be true", "Criteria on the same row"], ["OR: at least one is true", "Criteria on different rows"], ["Example AND", "Town \"Arima\" and FeePaid Yes, same row"], ["Example OR", "\"Arima\" on one row, \"Tobago\" on the next"]], "Everyday English can mislead: 'members from Arima and Tobago' is an OR query."],
    ["Calculated fields", "table", [["Need", "Entry in the Field row"], ["Total cost", "Total: [Price]*[Quantity]"], ["10% discount", "Discount: [Price]*0.1"], ["Balance", "Balance: [Fee]-[Paid]"]], "New name, then a colon, then field names in square brackets."]
  ],
  act: ["Query challenge", ["List all members from one town, showing name and phone only.", "Find members who joined after a given date AND have paid.", "Find members from either of two towns.", "Calculate the balance for each loan from two tables.", "Write your own query question for a partner."], "Five saved queries with sensible names"],
  sup: "Provide a screenshot of the design grid for the first query.", ext: "Create a parameter query that asks for the town.",
  q: [["Which criterion finds marks of 50 or more?", [">50", "<50", ">=50", "=<50"], 2, ">= includes 50."], ["Criteria on the same row of the grid mean", ["AND", "OR", "NOT", "SUM"], 0, "All must be true."], ["Which is a correct calculated field?", ["=Price*Qty", "[Total]", "Total=Price", "Total: [Price]*[Qty]"], 3, "It has a name, a colon and bracketed fields."], ["Running a select query", ["deletes records", "displays matching records", "adds a table", "changes the key"], 1, "The original data is unchanged."]],
  w: [["Write the criteria to find members from Tobago who have NOT paid their fee.", 2, "Town: \"Tobago\" (1); FeePaid: No, on the same row (1)."], ["A table has UnitPrice and Quantity. Write a calculated field called Cost that includes 12.5% VAT.", 3, "Cost: [UnitPrice]*[Quantity]*1.125: name and colon (1), fields in brackets multiplied (1), VAT factor (1)."]],
  hw: "Write criteria for six questions about a table of cars supplied by the teacher."
});

L("6.4", "Forms and sub-forms", [4], 3, {
  out: ["Create a form with the form wizard", "Select suitable fields and layout", "Create a form with a sub-form"],
  start: "Compare typing 20 records in a datasheet with typing them in a clear form. Ask which is safer for a new employee.",
  res: "Database from Lesson 6.2",
  s: [
    ["Why use a form?", "list", ["Shows one record at a time", "Guides the user with labels", "Hides fields that are not needed", "Reduces data entry errors", "Can show related records together"], "Data typed in a form is stored in the table."],
    ["Using the form wizard", "steps", [["Start", "Create, then Form Wizard"], ["Fields", "Pick the table and fields"], ["Layout", "Columnar, tabular or datasheet"], ["Finish", "Give a clear title"]], "A columnar layout suits one record per screen."],
    ["Main form and sub-form", "terms", [["Main form", "Shows a record from the 'one' side, such as a member"], ["Sub-form", "Shows related records from the 'many' side, such as loans"], ["Link", "The primary and foreign keys connect them"], ["Requirement", "The tables must already be related"]], "In the wizard, choose fields from both tables and view the data by the 'one' table."],
    ["Moving around and adding records", "table", [["Task", "How"], ["Next or previous record", "Navigation arrows"], ["Add a record", "New (blank) record button"], ["Find a record", "Search box"], ["Improve the look", "Layout or Design View"]], "Have students add one member and two loans through the form."]
  ],
  act: ["Front-desk form", ["Create a form for Members with the wizard.", "Create a second form with Loans as a sub-form.", "Improve the title and spacing.", "Add one member with two loans using only the form.", "Open the tables to confirm that the data was stored."], "Form with a working sub-form"],
  sup: "Complete the single-table form first.", ext: "Add a command button that opens a report.",
  q: [["Data entered in a form is stored in the", ["form", "query", "report", "table"], 3, "Forms are a window on to the table."], ["A sub-form shows", ["related records", "deleted records", "passwords", "charts only"], 0, "It displays the 'many' side."], ["Before creating a sub-form, the tables must be", ["printed", "related", "empty", "sorted"], 1, "The link decides which records appear."]],
  w: [["Give TWO advantages of using a form for data entry.", 2, "Any two: easier to read, fewer errors, hides unnecessary fields, one record at a time (1 each)."], ["Describe how to create a form with a sub-form using the wizard.", 4, "Start the wizard (1); choose fields from both related tables (1); view by the 'one' table with sub-form selected (1); choose the layout and name it (1)."]],
  hw: "Sketch a form with a sub-form for a doctor's office, showing patients and appointments."
});

L("6.5", "Reports", [4], 3, {
  out: ["Create a report with the report wizard", "Sort, group and summarise data", "Rename a report and output it to screen, printer or file"],
  start: "Show raw loan records beside a neat grouped report with totals. Ask which one a principal would want.",
  res: "Database from Lesson 6.2, printer or PDF output",
  s: [
    ["Report, query or form?", "table", [["Object", "Main purpose"], ["Table", "Stores data"], ["Query", "Finds data"], ["Form", "Enters and views data"], ["Report", "Presents data neatly for reading or printing"]], "Data cannot be edited in a report."],
    ["Using the report wizard", "steps", [["Source", "Choose a table or query and its fields"], ["Group", "For example, by town"], ["Sort and summarise", "Sort order; Sum, Avg, Min, Max"], ["Title", "Name the report"]], "Summary Options appears on the sorting screen and only when there is a number field."],
    ["Grouping and summary", "terms", [["Grouping", "Places records with the same value together"], ["Sorting", "Orders the records inside each group"], ["Count, Sum, Average", "Calculated for each group and overall"], ["Grand total", "Appears at the end of the report"]], "Compare the totals with a calculator to check them."],
    ["Finishing touches", "list", ["Change the title in Design or Layout View", "Widen any column showing #####", "Use landscape if fields do not fit", "Preview before printing", "Export to PDF to share"], "In a practical paper or SBA, the title must match the wording in the question exactly."]
  ],
  act: ["Report for the principal", ["Create a query of all loans with member details.", "Use the wizard to group by town and sort by surname.", "Add the total and average deposit for each group.", "Change the title to 'Equipment Loans by Town'.", "Export to PDF and check it against the requirements."], "Grouped report in PDF"],
  sup: "Use a prepared query as the source.", ext: "Add a count of members to each group footer.",
  q: [["Which object presents data for printing?", ["Table", "Report", "Form", "Key"], 1, "Reports are designed for presentation."], ["Placing all members from the same town together is", ["sorting only", "filtering", "grouping", "linking"], 2, "Records with a common value are grouped."], ["Which could be used as a report summary?", ["Average", "Password", "Primary key", "Data type"], 0, "Summaries include sum, average, min and max."], ["Before printing you should", ["delete the query", "close the file", "remove the title", "preview the report"], 3, "Layout problems can be fixed first."]],
  w: [["Distinguish between grouping and sorting in a report.", 2, "Grouping collects records with the same value (1); sorting arranges records in order (1)."], ["A manager wants total sales for each branch, listed by date. State the grouping field, sorting field and summary function.", 3, "Group by branch (1); sort by date (1); Sum of sales (1)."]],
  hw: "Draw the layout of a report that would help a school cafeteria manager. Label the group, sort and summary."
});

L("7.1", "Steps in problem-solving", [1, 2], 3, {
  out: ["Outline the steps in problem-solving", "Evaluate alternative solutions", "Break a large problem into smaller tasks"],
  start: "Give teams two minutes to plan a class beach lime for 30 people. Compare how each team split up the work.",
  res: "Chart paper, puzzle or planning task",
  s: [
    ["The problem-solving process", "steps", [["Define the problem", "What is given, and what is required?"], ["Propose and evaluate", "Suggest several solutions and compare them"], ["Choose the best", "Pick the most efficient solution"], ["Develop the algorithm", "Write the steps in order"], ["Test and validate", "Check with sample data"]], "Students should be able to list the steps in this order."],
    ["Evaluating solutions", "table", [["Way to find an average of three marks", "Good points", "Weak points"], ["Ask each student and use a calculator", "Simple", "Slow for many students"], ["Spreadsheet", "Fast and reusable", "Needs software"], ["Program", "Checks and repeats easily", "Takes time to write"]], "The most efficient solution uses the least time and resources while still being correct."],
    ["Divide and conquer", "terms", [["Meaning", "Split a large problem into smaller tasks"], ["Why", "Small tasks are easier to solve and test"], ["Teamwork", "Different people can work on different parts"], ["Combine", "Join the small solutions to solve the whole problem"]], "Link to the starter: food, transport, money and games."],
    ["Example: a school payroll", "list", ["Payroll", "    1. Get hours worked and rate", "    2. Calculate gross pay", "    3. Calculate deductions", "    4. Calculate net pay", "    5. Print the payslip"], "Ask which part could be divided again. Deductions can become tax, national insurance and health surcharge."]
  ],
  act: ["Break it down", ["Choose a large problem: run a school fair, manage a bus trip or operate a canteen.", "Divide it into at least four sub-problems.", "Divide one sub-problem further.", "Propose two solutions for one part and choose the more efficient, with a reason."], "Structure chart and evaluation"],
  sup: "Provide a partly completed chart.", ext: "Explain a situation in which dividing a problem adds extra work.",
  q: [["What is the FIRST step in problem-solving?", ["Test the solution", "Write the program", "Define the problem", "Choose a colour"], 2, "A problem must be understood before it is solved."], ["Divide and conquer means", ["splitting a problem into smaller tasks", "doing everything at once", "deleting data", "guessing"], 0, "Small tasks are easier to solve."], ["Which step comes after choosing the most efficient solution?", ["Define the problem", "Propose solutions", "Identify the user", "Develop the algorithm"], 3, "The chosen solution is then written as an algorithm."]],
  w: [["List the steps in problem-solving in the correct order.", 5, "Define; propose and evaluate solutions; choose the most efficient; develop the algorithm; test and validate (1 each, in order)."], ["Give TWO benefits of the divide-and-conquer approach.", 2, "Easier to solve and test (1); work can be shared (1)."]],
  hw: "Divide 'preparing for CSEC exams' into sub-problems at two levels."
});

L("7.2", "IPO charts, variables, constants and data types", [3, 4], 4, {
  out: ["Define a problem with an IPO chart", "Distinguish variables from constants", "Select suitable data types and identifiers"],
  start: "Read: 'A program accepts hours worked and pays $25 an hour.' Ask what can change and what stays fixed.",
  res: "Highlighters, IPO worksheet",
  s: [
    ["The IPO chart", "table", [["Input", "Process", "Output"], ["Hours", "Read Hours", "Pay"], ["Rate", "Read Rate", ""], ["", "Pay = Hours × Rate", ""], ["", "Print Pay", ""]], "Input: the source nouns. Output: what must be printed. Process: the actions between them."],
    ["Reading a question for clues", "table", [["Look for words like", "They usually show"], ["read, enter, accept, input, given", "Input"], ["calculate, find, determine, count", "Process"], ["print, display, output, show", "Output"]], "Underline the three groups in different colours."],
    ["Variables and constants", "terms", [["Variable", "A named memory location whose value can change while the program runs"], ["Constant", "A named value that stays the same while the program runs"], ["Identifier", "The name given to a variable or constant"], ["Literal", "An actual value written in the code, such as 25"]], "Example: Hours is a variable; VAT = 0.125 is a constant."],
    ["Data types", "table", [["Type", "Holds", "Example"], ["Integer", "Whole numbers", "15"], ["Real (floating point)", "Numbers with decimals", "12.75"], ["Character", "One symbol", "'M'"], ["String", "A series of characters", "'Port of Spain'"], ["Boolean", "TRUE or FALSE", "TRUE"]], "Money and averages are real; counting people is integer."],
    ["Good identifiers", "table", [["Poor", "Better", "Why"], ["x", "Price", "Describes the data"], ["Total Cost", "TotalCost", "No spaces allowed"], ["1stMark", "Mark1", "Cannot start with a digit"]], "Meaningful names earn documentation marks later."]
  ],
  act: ["Dissect the problem", ["Receive five short problem statements.", "Highlight input, process and output in different colours.", "Draw an IPO chart for each.", "List each variable or constant with its data type.", "Compare with a partner and resolve differences."], "Five IPO charts with a variable list"],
  sup: "Start with two problems whose clue words are underlined.", ext: "Write a problem statement to match a given IPO chart.",
  q: [["Which value should be a constant?", ["Student's mark", "Hours worked", "Customer's name", "Number of days in a week"], 3, "It never changes while the program runs."], ["The best data type for an average is", ["real", "integer", "Boolean", "character"], 0, "Averages can contain decimals."], ["In 'Accept a radius and print the area', the output is", ["radius", "pi", "area", "accept"], 2, "It is what must be printed."], ["Which is a valid identifier?", ["2ndName", "SecondName", "Second Name", "Second-Name"], 1, "It has no spaces or symbols and starts with a letter."]],
  w: [["Distinguish between a variable and a constant.", 2, "A variable's value can change during execution (1); a constant's value cannot (1)."], ["A program accepts the price of an item, adds 12.5% VAT and prints the final price. Draw the IPO chart.", 5, "Input: Price (1). Process: read Price (1); VAT = Price × 0.125 (1); Final = Price + VAT (1). Output: Final (1)."]],
  hw: "Write IPO charts for three problems from past papers chosen by the teacher."
});

L("7.3", "Algorithms, pseudocode and flowchart symbols", [5, 6], 3, {
  out: ["State the characteristics of a good algorithm", "Write pseudocode for sequential problems", "Use standard flowchart symbols"],
  start: "Have one student follow, literally, another student's spoken instructions for drawing a house. Discuss what went wrong.",
  res: "Flowchart symbol cards, mini whiteboards",
  s: [
    ["What makes a good algorithm?", "terms", [["Algorithm", "A sequence of instructions that solves a problem in a finite time"], ["Finite number of steps", "The list of steps is limited"], ["Precise and unambiguous", "Each step has only one meaning"], ["Logical flow of control", "Control passes from one step to the next in order"], ["Terminates", "It stops with a result"]], "'Add some sugar' is ambiguous; 'add 2 teaspoons' is precise."],
    ["Pseudocode for a sequence", "code", "START\n   PRINT \"Enter length and width\"\n   READ Length, Width\n   Area ← Length * Width\n   PRINT \"Area is \", Area\nSTOP", "Pseudocode has no strict rules like a program, but it must be clear and consistent. The arrow means 'store in'."],
    ["Arithmetic operators", "table", [["Operator", "Meaning", "Example", "Result"], ["+  −", "Add, subtract", "7 + 2", "9"], ["*  /", "Multiply, divide", "7 / 2", "3.5"], ["DIV", "Whole-number division", "7 DIV 2", "3"], ["MOD", "Remainder", "7 MOD 2", "1"]], "MOD 2 is a neat test for even numbers."],
    ["Flowchart of the area algorithm", "flow", { kind: "seq", n: [["t", "Start"], ["io", "Read Length, Width"], ["p", "Area = Length × Width"], ["io", "Print Area"], ["t", "Stop"]] }, "Oval: start and stop. Parallelogram: input and output. Rectangle: process. Diamond (next lesson): decision. Arrows show the flow."],
    ["Worked example: average of three", "code", "START\n   READ Num1, Num2, Num3\n   Sum ← Num1 + Num2 + Num3\n   Average ← Sum / 3\n   PRINT Average\nSTOP", "Ask what happens if the brackets are missing in Average ← Num1 + Num2 + Num3 / 3."]
  ],
  act: ["Pseudocode and flowchart pairs", ["Partner A writes pseudocode for a problem; Partner B draws its flowchart.", "Swap, compare and correct.", "Exchange roles for a second problem.", "Test both versions using simple numbers."], "Two problems shown in both forms"],
  sup: "Provide jumbled steps to put in order.", ext: "Convert a number of seconds to hours, minutes and seconds with DIV and MOD.",
  q: [["Which flowchart symbol shows input or output?", ["Oval", "Parallelogram", "Diamond", "Rectangle"], 1, "Slanted sides show data entering or leaving."], ["What is 17 MOD 5?", ["3", "3.4", "2", "5"], 2, "17 = 3 × 5 + 2."], ["Which is a characteristic of an algorithm?", ["It never ends", "It is vague", "It needs a computer", "Its steps are unambiguous"], 3, "Each step has one meaning."], ["Which symbol starts and ends a flowchart?", ["Oval", "Rectangle", "Diamond", "Arrow"], 0, "The terminator is an oval."]],
  w: [["State THREE characteristics of a good algorithm.", 3, "Any three: finite number of steps, precise, unambiguous, logical flow of control, terminates (1 each)."], ["Write pseudocode to read a temperature in Celsius and print it in Fahrenheit (F = C × 9 / 5 + 32).", 4, "READ C (1); F ← C * 9 / 5 + 32 (2); PRINT F (1)."]],
  hw: "Write pseudocode and draw a flowchart to find the cost of fuel for a trip."
});

L("7.4", "Selection, logical operators and truth tables", [6], 4, {
  out: ["Write IF-THEN and IF-THEN-ELSE statements", "Use relational and logical operators", "Construct truth tables for AND, OR and NOT"],
  start: "Give the rule 'If it is raining, take an umbrella, otherwise wear sunglasses.' Ask for more everyday rules in the same pattern.",
  res: "Number cards, truth table worksheet",
  s: [
    ["Relational operators", "table", [["Operator", "Meaning", "Example"], ["=", "Equal to", "Grade = 'A'"], ["<>", "Not equal to", "Code <> 0"], ["<  >", "Less than, greater than", "Age > 17"], ["<=  >=", "At most, at least", "Mark >= 50"]], "'At least 50' is >= 50. 'More than 50' is > 50."],
    ["IF-THEN-ELSE", "code", "START\n   READ Mark\n   IF Mark >= 50 THEN\n      PRINT \"Pass\"\n   ELSE\n      PRINT \"Try again\"\n   ENDIF\nSTOP", "Ask for the output with 49, 50 and 51. Boundary values matter."],
    ["The same decision as a flowchart", "flow", { kind: "branch", input: "Read Mark", cond: "Mark >= 50?", yes: "Print Pass", no: "Print Try again" }, "Exactly two labelled arrows leave the diamond."],
    ["Truth tables", "table", [["A", "B", "A AND B", "A OR B", "NOT A"], ["TRUE", "TRUE", "TRUE", "TRUE", "FALSE"], ["TRUE", "FALSE", "FALSE", "TRUE", "FALSE"], ["FALSE", "TRUE", "FALSE", "TRUE", "TRUE"], ["FALSE", "FALSE", "FALSE", "FALSE", "TRUE"]], "AND is true only when both are true. OR is false only when both are false."],
    ["Choosing among several options", "code", "IF Mark >= 75 THEN\n   PRINT \"Grade A\"\nELSE\n   IF Mark >= 60 THEN\n      PRINT \"Grade B\"\n   ELSE\n      PRINT \"Grade C\"\n   ENDIF\nENDIF", "Trace 80, 60 and 40. Ask what goes wrong if the 60 test comes first."]
  ],
  act: ["Decision lab", ["Write pseudocode for a cinema ticket: under 12 pays $25, others pay $45.", "Extend it so that people aged 60 or over also pay $25, using OR.", "Draw the flowchart.", "Build a truth table for (A OR B) AND NOT C.", "Test a partner's algorithm with boundary ages."], "Algorithm, flowchart and truth table"],
  sup: "Use a truth table with two inputs only.", ext: "Rewrite nested IFs using AND conditions and compare the two.",
  q: [["For which value is Age > 12 AND Age < 20 true?", ["12", "20", "15", "25"], 2, "15 satisfies both conditions."], ["TRUE AND FALSE gives", ["FALSE", "TRUE", "Both", "Neither"], 0, "AND needs both to be true."], ["Which condition means 'at most 100'?", ["X > 100", "X >= 100", "X < 100", "X <= 100"], 3, "100 is allowed, and so is anything less."], ["Which symbol represents a decision?", ["Oval", "Diamond", "Parallelogram", "Rectangle"], 1, "A diamond has a Yes and a No exit."]],
  w: [["Complete a truth table for NOT (A AND B).", 4, "TT: FALSE; TF: TRUE; FT: TRUE; FF: TRUE (1 each)."], ["Write pseudocode that reads a number and prints whether it is even or odd.", 4, "READ Num (1); IF Num MOD 2 = 0 THEN (1) PRINT \"Even\" (1); ELSE PRINT \"Odd\" ENDIF (1)."]],
  hw: "Write an algorithm that gives a 10% discount on purchases over $300, and draw its flowchart."
});

L("7.5", "Loops, counters and totals", [6], 3, {
  out: ["Distinguish definite from indefinite loops", "Write FOR, WHILE and REPEAT loops", "Use counters, totals and sentinel values"],
  start: "Ask a student to clap ten times, then ask another to clap until told to stop. Which one knew the number in advance?",
  res: "Mini whiteboards, loop cards",
  s: [
    ["Three kinds of loop", "table", [["Loop", "Repeats", "Tests"], ["FOR", "A known number of times", "Automatically counts"], ["WHILE", "While a condition is true", "Before the body; may run zero times"], ["REPEAT-UNTIL", "Until a condition is true", "After the body; runs at least once"]], "FOR is definite. WHILE and REPEAT are indefinite."],
    ["FOR loop with a total", "code", "Total ← 0\nFOR Count ← 1 TO 5 DO\n   READ Num\n   Total ← Total + Num\nENDFOR\nPRINT Total", "Total must start at zero before the loop, and be printed after it."],
    ["WHILE loop with a sentinel", "code", "Total ← 0\nCount ← 0\nREAD Num\nWHILE Num <> 999 DO\n   Total ← Total + Num\n   Count ← Count + 1\n   READ Num\nENDWHILE\nPRINT Total, Count", "999 is the sentinel that ends input. It must not be added to the total, so there is a READ before the loop and another at the end of the body."],
    ["The loop as a flowchart", "flow", { kind: "loop", init: "Total = 0; Read Num", cond: "Num <> 999?", body: "Add to Total; Read Num", out: "Print Total" }, "The arrow returns to the decision, not to the start."],
    ["Finding the largest", "code", "READ Num\nMax ← Num\nFOR Count ← 2 TO 10 DO\n   READ Num\n   IF Num > Max THEN\n      Max ← Num\n   ENDIF\nENDFOR\nPRINT Max", "Starting Max at the first number works even when every number is negative."]
  ],
  act: ["Loop workshop", ["Decide which loop suits each of six situations.", "Write an algorithm to total ten sales using FOR.", "Change it to stop when 0 is entered.", "Add a counter and calculate the average.", "Act out the algorithm: one student is Total and one is Count."], "Two loop algorithms and a justified choice list"],
  sup: "Provide the loops with missing lines to complete.", ext: "Handle the case in which no numbers are entered, so that division by zero is avoided.",
  q: [["Which loop is best for exactly 20 repetitions?", ["WHILE", "FOR", "REPEAT", "IF"], 1, "The number of repetitions is known."], ["A loop whose body always runs at least once is", ["REPEAT-UNTIL", "WHILE", "FOR", "ELSE"], 0, "Its condition is tested at the end."], ["Where should Total ← 0 be placed?", ["Inside the loop", "After the loop", "At the very end", "Before the loop"], 3, "Inside the loop it would reset every time."], ["A special value that ends input is a", ["constant", "counter", "sentinel", "string"], 2, "It signals the end of the data."]],
  w: [["Distinguish between a WHILE loop and a REPEAT-UNTIL loop.", 2, "WHILE tests before the body and may not run (1); REPEAT tests after and runs at least once (1)."], ["Write pseudocode to read 30 marks and print the average.", 6, "Total ← 0 (1); FOR 1 TO 30 (1); READ Mark (1); Total ← Total + Mark (1); Average ← Total / 30 after the loop (1); PRINT Average (1)."]],
  hw: "Write an algorithm that counts how many of 15 ages are under 18."
});

L("7.6", "Testing algorithms with trace tables", [7], 3, {
  out: ["Construct a trace table", "Carry out a dry run", "Use a trace table to find a logic error"],
  start: "Show a four-line algorithm. Everyone writes the output secretly, then compares. Discuss why the answers differ.",
  res: "Trace table grids, algorithm with a planted error",
  s: [
    ["Dry runs and trace tables", "terms", [["Dry run", "Working through an algorithm by hand"], ["Trace table", "Records the value of each variable at each step"], ["Columns", "One for each variable, plus output"], ["Rows", "A new row each time values change"]], "The computer does only what is written, so trace what is written and not what was intended."],
    ["Algorithm to trace", "code", "X ← 2\nY ← 1\nWHILE X < 10 DO\n   Y ← Y + X\n   X ← X * 2\nENDWHILE\nPRINT Y", "Give students three minutes to try it before showing the table."],
    ["The completed trace", "table", [["X", "Y", "X < 10?", "Output"], ["2", "1", "TRUE", ""], ["4", "3", "TRUE", ""], ["8", "7", "TRUE", ""], ["16", "15", "FALSE", "15"]], "In each pass Y is updated first, using the old X, and then X doubles."],
    ["Choosing test data", "table", [["Kind", "For marks 0 to 100, pass at 50"], ["Normal", "35, 72"], ["Boundary", "0, 49, 50, 100"], ["Invalid", "−5, 130"]], "Boundary values reveal > used in place of >=."],
    ["Finding a logic error", "code", "FOR Count ← 1 TO 3 DO\n   Total ← 0\n   READ Num\n   Total ← Total + Num\nENDFOR\nPRINT Total", "Trace with 4, 5, 6. The output is 6 instead of 15 because Total is reset on every pass."]
  ],
  act: ["Trace race", ["Pairs trace three algorithms of increasing difficulty.", "One partner reads each line; the other updates the table.", "Swap roles after each algorithm.", "Locate the logic error in the fourth algorithm and correct it.", "Prove the correction with a new trace."], "Four trace tables and one correction"],
  sup: "Provide the headings and first two rows.", ext: "Write an algorithm with one hidden error for another pair to find.",
  q: [["A trace table is used to", ["format text", "store files", "check an algorithm by hand", "draw charts"], 2, "It records values step by step."], ["X ← 5; X ← X + 3; PRINT X gives", ["8", "5", "53", "3"], 0, "5 + 3 = 8 replaces the old value."], ["For a pass mark of 50, the best boundary data is", ["10, 20", "49, 50", "70, 80", "0, 0"], 1, "They sit on each side of the limit."], ["A = 3, B = 4. After A ← B and B ← A, the values are", ["A=4, B=3", "A=3, B=4", "A=3, B=3", "A=4, B=4"], 3, "The original A is overwritten first."]],
  w: [["Trace: N ← 1; FOR I ← 1 TO 4 DO N ← N * I ENDFOR; PRINT N. Show I and N.", 5, "I=1, N=1; I=2, N=2; I=3, N=6; I=4, N=24 (1 each); output 24 (1)."], ["Explain why boundary data should be included when testing.", 2, "Errors often occur at limits (1), such as using > instead of >= (1)."]],
  hw: "Trace two algorithms set by the teacher and state the purpose of each."
});

L("8.1", "Programming languages and implementation", [1, 2], 4, {
  out: ["Distinguish low-level from high-level languages", "Describe the steps in implementing a program", "Differentiate a compiler from an interpreter"],
  start: "Write the same instruction three ways: 10110000, MOV AL, 5 and Total := 5. Ask which one students would rather write, and which the computer understands.",
  res: "Programming environment, language comparison cards",
  s: [
    ["Low-level and high-level languages", "table", [["Feature", "Low-level", "High-level"], ["Looks like", "Binary or short codes", "English and mathematics"], ["Examples", "Machine, assembly", "Pascal, C, Visual Basic, Python"], ["Ease of use", "Difficult", "Easier to write and correct"], ["Machine dependence", "Written for one processor type", "Can run on many after translation"]], "Machine language is the only one the CPU runs directly."],
    ["Assembly and machine language", "terms", [["Machine language", "Binary instructions of 0s and 1s"], ["Assembly language", "Short codes such as ADD and MOV"], ["Source code", "The program as the programmer writes it"], ["Object code", "The machine-language version after translation"]], "An assembler translates assembly language to machine code."],
    ["Steps in implementing a program", "steps", [["Create source code", "Type it in an editor"], ["Translate and link", "Compile, then join with library code"], ["Execute", "Load and run the program"], ["Maintain", "Correct and update over time"]], "Compiled programs are linked to make an executable file."],
    ["Compiler or interpreter?", "table", [["Compiler", "Interpreter"], ["Translates the whole program at once", "Translates one line at a time"], ["Lists errors after compiling", "Stops at the first error it meets"], ["Produces object code to run again", "Needs the source every time"], ["Finished program runs faster", "Handy for testing small parts"]], "Demonstrate a compile error in the class programming environment."]
  ],
  act: ["First program", ["Open the programming environment.", "Type a program that displays your name and form.", "Compile and run it.", "Remove a semicolon or quotation mark and record the message.", "Label the source code, translation and execution stages in your notes."], "Working first program and an error log"],
  sup: "Provide the program to copy exactly.", ext: "Research why some languages use both a compiler and an interpreter.",
  q: [["Which language does the CPU execute directly?", ["Machine language", "Pascal", "Assembly", "Python"], 0, "Everything else must be translated."], ["A compiler", ["prints documents", "runs one line at a time", "stores data", "translates the whole program"], 3, "It produces object code for the whole program."], ["The program written by the programmer is called", ["object code", "source code", "machine code", "test data"], 1, "It is the original text."], ["Which is a high-level language?", ["Binary", "Assembly", "Visual Basic", "Machine code"], 2, "Its statements are close to English."]],
  w: [["Give TWO advantages of high-level languages over low-level languages.", 2, "Easier to read, write or debug (1); portable between machines (1)."], ["Outline the steps involved in implementing a program.", 4, "Create source code (1); translate or compile and link (1); execute (1); maintain (1)."]],
  hw: "Make a table of five programming languages, their level and one use of each."
});

L("8.2", "Variables, input, output and arithmetic", [4, 5], 6, {
  out: ["Declare variables and constants in a program", "Translate sequential pseudocode into code", "Use arithmetic operators and format output"],
  start: "Display pseudocode beside a finished program. Students draw lines between matching parts.",
  res: "Programming environment, pseudocode-to-code reference sheet",
  s: [
    ["From pseudocode to Pascal", "table", [["Pseudocode", "Pascal"], ["READ Num", "readln(Num);"], ["PRINT \"Hello\"", "writeln('Hello');"], ["Total ← A + B", "Total := A + B;"], ["Constant VAT = 0.125", "const VAT = 0.125;"], ["Start and stop", "begin ... end."]], "Pascal is used in these lessons because it is close to pseudocode. Any suitable language may be used; the written exam does not test a specific one."],
    ["Structure of a program", "code", "program AreaOfRoom;\nvar\n   Length, Width, Area : real;\nbegin\n   write('Enter length: ');\n   readln(Length);\n   write('Enter width: ');\n   readln(Width);\n   Area := Length * Width;\n   writeln('Area is ', Area:0:2);\nend.", "Area:0:2 shows two decimal places. The final end has a full stop."],
    ["Declaring data", "table", [["Data type", "Pascal declaration"], ["Integer", "Age : integer;"], ["Real", "Price : real;"], ["Character", "Gender : char;"], ["String", "Name : string;"], ["Boolean", "Paid : boolean;"]], "Every variable must be declared before it is used."],
    ["Using a constant", "code", "program AddVAT;\nconst\n   VAT = 0.125;\nvar\n   Price, Final : real;\nbegin\n   write('Enter price: ');\n   readln(Price);\n   Final := Price + Price * VAT;\n   writeln('Final price: $', Final:0:2);\nend.", "If the rate changes, only one line has to be edited."],
    ["Two kinds of division", "table", [["Expression", "Result", "Type"], ["7 / 2", "3.5", "real"], ["7 div 2", "3", "integer"], ["7 mod 2", "1", "integer"]], "Storing 7 / 2 in an integer variable causes a type error."]
  ],
  act: ["Coding circuit", ["Type and run the area program.", "Write a program that converts TT dollars to US dollars with the rate as a constant.", "Write a program that finds the average of three marks.", "Write a program that splits minutes into hours and minutes with div and mod.", "Test each with two sets of data."], "Four tested programs"],
  sup: "Provide each program with blanks to fill.", ext: "Work out the smallest number of notes needed to pay a given amount.",
  q: [["Which declares a whole-number variable in Pascal?", ["Age : real;", "Age := integer;", "Age : integer;", "integer Age;"], 2, "The name comes first, then a colon and the type."], ["Which symbol assigns a value in Pascal?", ["=", ":=", "==", "->"], 1, ":= stores a value in a variable."], ["What does 23 mod 5 give?", ["3", "4", "4.6", "5"], 0, "23 = 4 × 5 + 3."], ["Which data type suits the answer to A / B?", ["integer", "char", "boolean", "real"], 3, "Division may give decimals."]],
  w: [["Write Pascal declarations for a student's name, age and average.", 3, "Name : string; (1) Age : integer; (1) Average : real; (1)"], ["Write a program that reads hours worked and hourly rate and prints the pay.", 6, "Program structure (1); declarations (1); prompts (1); reads both values (1); correct calculation (1); output (1)."]],
  hw: "Write and trace a program that finds the perimeter of a rectangle."
});

L("8.3", "Programming decisions", [5], 6, {
  out: ["Code IF-THEN and IF-THEN-ELSE statements", "Use relational and logical operators in conditions", "Code nested decisions"],
  start: "Show a program that prints 'Pass' for every mark, even 20. Ask what is missing.",
  res: "Programming environment, decision problems",
  s: [
    ["IF-THEN-ELSE in Pascal", "code", "program PassOrFail;\nvar\n   Mark : integer;\nbegin\n   write('Enter mark: ');\n   readln(Mark);\n   if Mark >= 50 then\n      writeln('Pass')\n   else\n      writeln('Try again');\nend.", "There is no semicolon before else. This is the commonest beginner error."],
    ["Several statements in one branch", "code", "if Total > 300 then\nbegin\n   Discount := Total * 0.10;\n   Total := Total - Discount;\n   writeln('Discount given');\nend;", "Without begin and end, only the first statement belongs to the if."],
    ["Combining conditions", "table", [["Rule", "Condition"], ["Teenager", "(Age >= 13) and (Age <= 19)"], ["Child or senior", "(Age < 12) or (Age >= 60)"], ["Not a member", "not Member"], ["Mark out of range", "(Mark < 0) or (Mark > 100)"]], "Pascal needs brackets around each part when using and or or."],
    ["Nested decisions", "code", "if Mark >= 75 then\n   writeln('Grade A')\nelse if Mark >= 60 then\n   writeln('Grade B')\nelse if Mark >= 50 then\n   writeln('Grade C')\nelse\n   writeln('Ungraded');", "Only the first true condition is carried out. Test 75, 74, 60, 50 and 49."]
  ],
  act: ["Decision programs", ["Write a program that says whether a person can vote (18 or older).", "Write a cinema program with child, adult and senior prices.", "Add validation so that a negative age displays an error.", "Write a grading program with four grades.", "Record the results for boundary values."], "Three tested programs and a test table"],
  sup: "Begin with programs that contain one deliberate gap.", ext: "Print the largest of three numbers without storing them in sorted order.",
  q: [["In Pascal, what must NOT come directly before else?", ["A space", "A comment", "A semicolon", "A string"], 2, "It would end the if statement early."], ["Which condition is true for a teenager aged 13 to 19?", ["(A >= 13) and (A <= 19)", "(A > 13) or (A < 19)", "(A = 13) and (A = 19)", "(A < 13) and (A > 19)"], 0, "Both limits must be satisfied."], ["Several statements in a branch are grouped using", ["var and const", "read and write", "div and mod", "begin and end"], 3, "They form one block."], ["With the nested grading code, a mark of 74 prints", ["Grade A", "Grade B", "Grade C", "Ungraded"], 1, "74 is below 75 but at least 60."]],
  w: [["Find and correct TWO errors: if Age > 18 then; writeln('Adult'); else writeln('Minor');", 4, "Remove the semicolon after then (2); remove the semicolon before else (2)."], ["Write a program segment that prints 'Free delivery' for orders of $200 or more; otherwise prints the $30 delivery charge.", 4, "Condition Order >= 200 (1); true output (1); else (1); output of the charge (1)."]],
  hw: "Write a program that reads three sides and states whether the triangle is equilateral."
});

L("8.4", "Programming loops", [5], 8, {
  out: ["Code FOR, WHILE and REPEAT loops", "Use counters, totals and sentinel values in code", "Choose and justify a loop for a problem"],
  start: "Ask students to change a program so that it prints 'I will practise' 100 times. Let them discover that copying lines is not the answer.",
  res: "Programming environment, loop problems",
  s: [
    ["FOR loop", "code", "program TotalSales;\nvar\n   Count : integer;\n   Sale, Total : real;\nbegin\n   Total := 0;\n   for Count := 1 to 5 do\n   begin\n      write('Enter sale ', Count, ': ');\n      readln(Sale);\n      Total := Total + Sale;\n   end;\n   writeln('Total: $', Total:0:2);\nend.", "Point out initialise, accumulate and print: before, inside and after the loop."],
    ["WHILE loop with a sentinel", "code", "Count := 0;\nTotal := 0;\nreadln(Num);\nwhile Num <> 999 do\nbegin\n   Count := Count + 1;\n   Total := Total + Num;\n   readln(Num);\nend;\nif Count > 0 then\n   writeln('Average: ', Total / Count:0:2);", "The if prevents division by zero when 999 is entered first."],
    ["REPEAT loop for validation", "code", "repeat\n   write('Enter a mark from 0 to 100: ');\n   readln(Mark);\nuntil (Mark >= 0) and (Mark <= 100);", "It keeps asking until the data is valid. This links to range checks in Section 1."],
    ["Choosing a loop", "table", [["Situation", "Loop", "Reason"], ["Marks for a class of 30", "FOR", "Number is known"], ["Sales until 0 is entered", "WHILE", "Unknown number; possibly none"], ["Ask again until valid", "REPEAT", "Must ask at least once"]], "Ask for one more situation for each loop."],
    ["Avoiding infinite loops", "list", ["Make sure something in the loop changes the condition", "Read the next value inside a WHILE loop", "Check whether the condition can ever become false", "Know how to stop a running program"], "Demonstrate an infinite loop and how to end it."]
  ],
  act: ["Loop project", ["Print a multiplication table for a chosen number.", "Read ten temperatures and print the highest and the average.", "Total customer purchases until 0 is entered.", "Add a range check with REPEAT.", "Trace one of the programs on paper."], "Three looping programs and one trace table"],
  sup: "Provide a FOR loop template with labelled gaps.", ext: "Print a triangle of stars using one loop inside another.",
  q: [["How many times does 'for I := 3 to 8 do' repeat?", ["5", "6", "8", "3"], 1, "3, 4, 5, 6, 7 and 8 make six passes."], ["Which loop is best for repeating a request until data is valid?", ["REPEAT", "FOR", "IF", "CASE"], 0, "The question must be asked at least once."], ["An infinite loop happens when", ["the program is printed", "the variable is declared", "the loop is short", "the condition never changes"], 3, "Nothing makes the loop stop."], ["What should happen to Total before the loop?", ["Be printed", "Be deleted", "Be set to 0", "Be read"], 2, "It needs a known starting value."]],
  w: [["Write a loop that prints the even numbers from 2 to 20.", 4, "e.g. for I := 1 to 10 do writeln(I * 2); correct loop (2), correct expression (1), output (1)."], ["Write a program that reads ages until 0 is entered and prints how many were 18 or over.", 8, "Declarations (1); Count := 0 (1); first read (1); while Age <> 0 (1); if Age >= 18 (1); increment Count (1); next read inside loop (1); print after loop (1)."]],
  hw: "Write a program that finds the total and average of any number of sales, ending with −1."
});

L("8.5", "Testing and debugging programs", [3], 5, {
  out: ["Distinguish syntax, logic and runtime errors", "Create normal, boundary and invalid test data", "Use debugging techniques to correct a program"],
  start: "Compare three sentences: 'Cat the sat', 'The cat drove the moon' and an instruction to divide a cake among no one. Ask what is wrong with each.",
  res: "Programming environment, programs with planted bugs",
  s: [
    ["Three types of error", "table", [["Error", "Meaning", "Found when", "Example"], ["Syntax", "Breaks the language's rules", "Translating", "Missing semicolon"], ["Logic", "Runs, but gives a wrong answer", "Checking results", "Adding instead of multiplying"], ["Runtime", "Stops while running", "Executing", "Dividing by zero"]], "Match each one to a sentence in the starter."],
    ["Useful terms", "terms", [["Debugging", "Finding and correcting errors"], ["Testing", "Running a program with chosen data to see if it works"], ["Test data", "Values selected to check the program"], ["Expected result", "The answer worked out by hand beforehand"]], "Work out the expected result before running the program."],
    ["A test plan", "table", [["Test", "Data", "Kind", "Expected"], ["1", "72", "Normal", "Pass"], ["2", "50", "Boundary", "Pass"], ["3", "49", "Boundary", "Try again"], ["4", "−3", "Invalid", "Error message"]], "Students add an 'Actual' column when they run the tests."],
    ["Debugging techniques", "steps", [["Read", "Study the message and line number"], ["Trace", "Use a trace table"], ["Watch", "Print or watch variable values"], ["Fix and retest", "Change one thing, then test again"]], "The real mistake is often on the line above the one reported."],
    ["Find the bug", "code", "Total := 0;\nfor Count := 1 to 4 do\n   readln(Num);\n   Total := Total + Num;\nwriteln(Total);", "Logic error: begin and end are missing, so only the last number is added."]
  ],
  act: ["Bug hunt", ["Open three faulty programs.", "Identify and classify each error.", "Correct the errors one at a time, recording each change.", "Write a test plan with at least five tests.", "Run the tests and complete the 'Actual' column."], "Corrected programs, error log and test plan"],
  sup: "State the number of errors in each program.", ext: "Swap programs containing your own planted errors with another pair.",
  q: [["A program runs but gives a wrong total. This is a", ["syntax error", "logic error", "runtime error", "hardware fault"], 1, "The instructions are valid but wrong."], ["Dividing by zero during execution causes a", ["syntax error", "logic error", "spelling error", "runtime error"], 3, "The program fails while running."], ["The process of removing errors is", ["debugging", "linking", "compiling", "maintaining hardware"], 0, "Bugs are found and fixed."], ["A missing end in a program is a", ["runtime error", "logic error", "syntax error", "test case"], 2, "It breaks the rules of the language."]],
  w: [["Distinguish between a syntax error and a logic error, giving an example of each.", 4, "Syntax breaks language rules (1), example (1); logic gives wrong results though the program runs (1), example (1)."], ["A program accepts ages from 11 to 19. Suggest FOUR test values and say why each is used.", 4, "e.g. 15 normal; 11 and 19 boundary, accepted; 10 or 20 just outside, rejected (1 each with reason)."]],
  hw: "Write a test plan with six tests for the program you wrote in Lesson 8.4."
});

L("8.6", "Documenting programs", [6], 3, {
  out: ["Distinguish internal from external documentation", "Improve a program with comments, indentation and white space", "Write a simple user manual"],
  start: "Show a correct program with names a, b and c and no spacing. Ask what it does, then show the documented version.",
  res: "Undocumented program, sample user manual",
  s: [
    ["Two kinds of documentation", "terms", [["Internal", "Inside the program: comments, names, indentation, white space"], ["External", "Outside the program: user manual, design documents"], ["Reader of internal", "Programmers who will change the code"], ["Reader of external", "People who will use or manage the program"]], "The programmer who benefits most is often you, three months later."],
    ["Before", "code", "program p; var a,b,c:real;\nbegin readln(a); readln(b);\nc:=a*b*1.125; writeln(c:0:2); end.", "It works, but it is hard to read and to change."],
    ["After", "code", "program ItemCost;\n{ Finds the cost of items including VAT }\nconst\n   VAT = 0.125;\nvar\n   Price, Quantity, Cost : real;\nbegin\n   { Get the data }\n   readln(Price);\n   readln(Quantity);\n\n   { Calculate and display the cost }\n   Cost := Price * Quantity * (1 + VAT);\n   writeln(Cost:0:2);\nend.", "Ask students to name each improvement."],
    ["Parts of a user manual", "list", ["Purpose of the program", "Hardware and software needed", "How to start and close the program", "How to enter data, with screenshots", "Error messages and what to do", "Contact for help"], "Write for someone who has never seen the program."]
  ],
  act: ["Document and defend", ["Take the undocumented program and rename every variable.", "Add a header comment with the title, author, date and purpose.", "Indent and add white space and useful comments.", "Write a one-page user manual with a screenshot.", "Ask a classmate to use the program with only the manual."], "Documented program and user manual"],
  sup: "Provide a user manual template.", ext: "Decide which comments in a sample program are unnecessary, and explain why.",
  q: [["Which is internal documentation?", ["User manual", "Training video", "Comments", "Website"], 2, "They are written inside the code."], ["Indentation is used to", ["show the structure of the code", "speed up the CPU", "save memory", "fix logic errors"], 0, "It makes blocks easy to see."], ["A user manual is", ["object code", "internal documentation", "a compiler", "external documentation"], 3, "It is separate from the program."]],
  w: [["State THREE features of good internal documentation.", 3, "Any three: meaningful names, comments, indentation, white space (1 each)."], ["Explain TWO reasons for documenting a program.", 4, "Easier to maintain or correct (1), because others can follow the logic (1); helps users (1) operate it without the programmer (1)."]],
  hw: "Document a program from an earlier lesson fully and submit both versions."
});

L("8.7", "Programming project", [2, 3, 4, 5, 6], 3, {
  out: ["Solve a complete problem from definition to documentation", "Combine decisions and loops in one program", "Assemble clear evidence of a complete solution"],
  start: "Display a sample cover page, pseudocode, program and screenshot. Ask students to put them in order and say what is missing.",
  res: "Project brief, programming environment, document software",
  s: [
    ["What a complete solution contains", "steps", [["Define", "Cover sheet and problem definition"], ["Design", "Flowchart or pseudocode"], ["Trace", "Trace table with test data"], ["Code and run", "Source code and screenshots"]], "These parts are useful for Paper 032 practice, and for the SBA where a school still offers it in 2027."],
    ["Practice brief: car wash", "list", ["A car wash charges $60 for a car and $90 for a van", "Customers who wash more than five times a month get 10% off", "Read the type and number of washes for each customer", "Stop when the type entered is X", "Print each bill, the number of customers and total income"], "Invented practice brief. Underline input, process and output together."],
    ["Pseudocode plan", "code", "Customers ← 0; Income ← 0\nREAD VehicleType\nWHILE VehicleType <> \"X\" DO\n   READ Washes\n   IF VehicleType = \"C\" THEN Rate ← 60\n   ELSE Rate ← 90 ENDIF\n   Bill ← Washes * Rate\n   IF Washes > 5 THEN Bill ← Bill * 0.9 ENDIF\n   PRINT Bill\n   Customers ← Customers + 1\n   Income ← Income + Bill\n   READ VehicleType\nENDWHILE\nPRINT Customers, Income", "Build this with the class. Let them attempt the code alone."],
    ["Test data with expected results", "table", [["Type", "Washes", "Expected bill"], ["C", "5", "$300.00"], ["C", "6", "$324.00"], ["V", "10", "$810.00"], ["X", "", "Customers 3, income $1,434.00"]], "Check by hand: 6 × 60 = 360, less 10% = 324. 10 × 90 = 900, less 10% = 810."]
  ],
  act: ["Complete the project", ["Write the problem definition and IPO chart.", "Copy and trace the pseudocode with the test data.", "Write, run and document the program.", "Take screenshots of each test.", "Assemble everything into one PDF with a cover sheet."], "Practice project PDF"],
  sup: "Remove the discount rule on the first attempt.", ext: "Validate the vehicle type and add a count of vans.",
  q: [["In the brief, six washes for a car costs", ["$360", "$324", "$540", "$60"], 1, "360 less 10% is 324."], ["Why is Income set to 0 before the loop?", ["To end the program", "To print it", "To give the total a starting value", "To validate data"], 2, "Accumulators must be initialised."], ["Which shows that the program ran correctly?", ["Screenshots of output", "The cover sheet", "The title", "The font used"], 0, "They are evidence of execution."]],
  w: [["Draw the IPO chart for the car wash problem.", 6, "Inputs: vehicle type, washes (2). Processes: find rate, calculate bill, apply discount, accumulate customers and income (2). Outputs: bill, customers, income (2)."], ["Write the program for the car wash problem.", 12, "Declarations (2); initialisation (1); loop with sentinel (2); rate decision (2); discount decision (2); accumulation (1); outputs (1); documentation (1)."]],
  hw: "Finish the project PDF and check it against the list of required parts."
});
