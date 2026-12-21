// Video games: each YouTube video stops at checkpoints for a question.
// at: seconds into the video, or a fraction of its length (0 to 1); 1 means when it ends.
// Each question: [question, [choices], index of the right answer, why]
window.GAMES = [
  { s: 1, title: "What makes a computer a computer?", yt: "mCq8-xTH7jA", by: "Code.org", lesson: "1.2", cps: [
    { at: 0.35, q: ["Which four things do all computers do?", ["Input, store, process and output", "Type, print, save and send", "Download, upload, stream and share", "Start, run, stop and restart"], 0, "Every computer takes input, stores information, processes it and outputs the results. This is the IPOS cycle."] },
    { at: 0.6, q: ["A student types on a keyboard. Which stage of the IPOS cycle is this?", ["Input", "Processing", "Output", "Storage"], 0, "The keyboard sends data into the computer, so it is input."] },
    { at: 0.85, q: ["Which part of the computer does the processing?", ["CPU", "Monitor", "Mouse", "Printer"], 0, "The central processing unit (CPU) carries out the instructions."] },
    { at: 1, q: ["A phone shows a photo on its screen. Which stage is this?", ["Output", "Input", "Storage", "Processing"], 0, "Showing the result to the user is output."] }] },
  { s: 2, title: "The Internet: wires, cables and Wi-Fi", yt: "ZhEf7e4kopM", by: "Code.org", lesson: "2.2", cps: [
    { at: 0.3, q: ["What travels through the Internet to carry a message?", ["Bits: 1s and 0s", "Paper copies", "Sound waves only", "Pictures drawn by hand"], 0, "All data, whether text, pictures or video, is sent as bits."] },
    { at: 0.55, q: ["How many bits can be sent each second is called", ["bandwidth", "latency", "a protocol", "an IP address"], 0, "Bandwidth is the amount of data sent per second. Latency is how long one bit takes to arrive."] },
    { at: 0.8, q: ["Which medium sends data as pulses of light?", ["Fibre optic cable", "Twisted pair cable", "Coaxial cable", "Bluetooth"], 0, "Fibre optic cable carries light. It is very fast and loses little signal, but it costs more."] },
    { at: 1, q: ["Wi-Fi sends data using", ["radio waves", "fibre optic light", "copper wire only", "satellite dishes only"], 0, "Wi-Fi is wireless and uses radio waves. The signal weakens over distance."] }] },
  { s: 3, title: "Cybersecurity and crime", yt: "AuYNXgO_f3Y", by: "Code.org", lesson: "3.2", cps: [
    { at: 0.3, q: ["A program that copies itself and damages files is a", ["virus", "firewall", "browser", "spreadsheet"], 0, "A virus is malware that spreads and harms data or programs."] },
    { at: 0.55, q: ["Thousands of infected computers flood a website until it stops working. This is", ["a denial of service attack", "phishing", "software piracy", "encryption"], 0, "In a distributed denial of service (DDoS) attack, a botnet sends so many requests that the site cannot answer real users."] },
    { at: 0.8, q: ["An email pretends to be from your bank and asks for your password. This is", ["phishing", "a backup", "a firewall", "two-factor authentication"], 0, "Phishing tricks people into giving away personal details."] },
    { at: 1, q: ["Which habit best protects your computer?", ["Install updates and do not run software you do not trust", "Use the same password everywhere", "Turn off the antivirus to make it faster", "Click links in emails from strangers"], 0, "Updates fix weaknesses, and untrusted software can carry malware."] }] },
  { s: 4, title: "Mail merge in Word", yt: "rGG-In7PAEk", by: "Kevin Stratvert", lesson: "4.4", cps: [
    { at: 0.2, q: ["What does a mail merge produce?", ["A personal copy of one document for each person on a list", "One letter that everyone shares", "A table of contents", "A website"], 0, "Mail merge joins one main document with a list of people to make a personal copy for each."] },
    { at: 0.45, q: ["Where does the list of names and addresses come from?", ["The data source, such as an Excel sheet", "The header", "The footnotes", "The spell checker"], 0, "The data source holds the records. Each column becomes a field you can insert."] },
    { at: 0.7, q: ["A placeholder such as «FirstName» in the letter is called a", ["merge field", "hyperlink", "watermark", "page break"], 0, "Merge fields show where each person's details will be placed."] },
    { at: 1, q: ["Why preview the results before finishing the merge?", ["To check that each person's details appear correctly", "To delete the data source", "To change the font of every letter", "To add a table of contents"], 0, "Previewing catches mistakes, such as a wrong field or missing data, before you print or send."] }] },
  { s: 4, title: "Automatic table of contents", yt: "45s9VKQ6wEI", by: "Kevin Stratvert", lesson: "4.3", cps: [
    { at: 0.3, q: ["What must you apply to headings before Word can build a table of contents?", ["Heading styles", "Footnotes", "A password", "Columns"], 0, "Word builds the table from text that has Heading 1, Heading 2 and other heading styles."] },
    { at: 0.6, q: ["Where is the Table of Contents command?", ["The References tab", "The Mailings tab", "The Review tab", "The Draw tab"], 0, "References > Table of Contents."] },
    { at: 1, q: ["You add a new chapter. What should you do to the table of contents?", ["Update the table", "Delete it and type it again", "Nothing; it never changes", "Print the document"], 0, "Update Table refreshes the headings and page numbers."] }] },
  { s: 4, title: "Build a website with Google Sites", yt: "1G51dz5Gt-g", by: "Kevin Stratvert", lesson: "4.7", cps: [
    { at: 146, q: ["What is a domain name?", ["The address people type to reach a website", "The colour scheme of a website", "A program that blocks viruses", "The first page of a document"], 0, "A domain name, such as cxc.org, is an easy-to-remember website address."] },
    { at: 860, q: ["What helps visitors move between the pages of a website?", ["Navigation links", "A watermark", "A spreadsheet", "A footnote"], 0, "A menu of links lets visitors move from page to page."] },
    { at: 1170, q: ["Why preview a site on different screen sizes?", ["To check it is easy to use on phones as well as computers", "To make the site load slower", "To remove all the pictures", "To change the domain name"], 0, "Many visitors use phones, so the layout must work on small screens."] },
    { at: 1, q: ["What happens when you publish the site?", ["It goes online for others to see", "It is deleted", "It is printed", "It becomes a Word document"], 0, "Publishing puts the website on the Internet at its address."] }] },
  { s: 5, title: "Relative and absolute cell references", yt: "oSNuRasYl60", by: "Kevin Stratvert", lesson: "5.3", cps: [
    { at: 0.3, q: ["The formula =A2*B2 is copied down one row. What does it become?", ["=A3*B3", "=A2*B2", "=B2*C2", "=A1*B1"], 0, "Relative references change to match the new row."] },
    { at: 0.6, q: ["Which reference stays the same when the formula is copied?", ["$E$1", "E1", "E$", "1E"], 0, "The dollar signs lock both the column and the row."] },
    { at: 0.85, q: ["Which key adds the dollar signs to a reference while you type a formula?", ["F4", "F1", "Tab", "Esc"], 0, "Pressing F4 switches a reference between relative, absolute and mixed."] },
    { at: 1, q: ["In $B4, which part is locked?", ["The column B", "The row 4", "Both", "Neither"], 0, "The dollar sign is only in front of B, so this is a mixed reference with the column locked."] }] },
  { s: 5, title: "The IF function", yt: "2mzGsJtJvLc", by: "Kevin Stratvert", lesson: "5.2", cps: [
    { at: 0.3, q: ["The first part of an IF function is", ["the logical test", "the value if false", "the sum", "the chart"], 0, "IF(logical test, value if true, value if false)."] },
    { at: 0.6, q: ["=IF(B2>=50,\"Pass\",\"Fail\") and B2 holds 50. What shows?", ["Pass", "Fail", "50", "An error"], 0, "50 is greater than or equal to 50, so the test is true."] },
    { at: 1, q: ["Why are \"Pass\" and \"Fail\" in quotation marks?", ["They are text", "They are cell addresses", "They are numbers", "They are functions"], 0, "Text in a formula goes inside quotation marks."] }] },
  { s: 6, title: "Microsoft Access for beginners", yt: "ubmwp8kbfPc", by: "Kevin Stratvert", lesson: "6.1", cps: [
    { at: 154, q: ["Why use a database instead of a spreadsheet for large sets of related data?", ["It links related tables and keeps the data consistent", "It can only hold numbers", "It cannot be searched", "It has no fields"], 0, "Databases store related data in linked tables, so each fact is stored once."] },
    { at: 874, q: ["In a table, one complete row about one item is a", ["record", "field", "query", "report"], 0, "A record is one row. A field is one column."] },
    { at: 1140, q: ["Tables are linked by a field that holds the primary key of another table. That field is a", ["foreign key", "calculated field", "form", "label"], 0, "A foreign key links a record to a record in another table."] },
    { at: 1665, q: ["Which object finds the records that meet given criteria?", ["Query", "Form", "Report", "Macro"], 0, "A query selects the records and fields you ask for."] },
    { at: 1, q: ["Which object gives a printed summary of the data?", ["Report", "Table", "Query", "Field"], 0, "Reports present data for printing, often grouped and totalled."] }] },
  { s: 7, title: "Flowchart symbols", yt: "kxZJv56BxU8", by: "Christopher Kalodikis", lesson: "7.3", cps: [
    { at: 0.3, q: ["Which shape is used for Start and Stop?", ["Oval (terminal)", "Diamond", "Rectangle", "Parallelogram"], 0, "Every flowchart begins and ends with a terminal symbol."] },
    { at: 0.55, q: ["Which shape asks a question with a yes or no answer?", ["Diamond (decision)", "Oval", "Rectangle", "Arrow"], 0, "A decision has two exits, such as Yes and No."] },
    { at: 0.8, q: ["READ Age goes in which shape?", ["Parallelogram (input/output)", "Diamond", "Oval", "Circle"], 0, "Input and output both use the parallelogram."] },
    { at: 1, q: ["Total ← Total + Price goes in which shape?", ["Rectangle (process)", "Diamond", "Parallelogram", "Oval"], 0, "A calculation or assignment is a process."] }] },
  { s: 8, title: "write, writeln, read and readln", yt: "DjwVuE_fADY", by: "YourLearning24seven", lesson: "8.2", cps: [
    { at: 0.3, q: ["What is the difference between write and writeln?", ["writeln moves to a new line afterwards", "write moves to a new line afterwards", "writeln reads from the keyboard", "There is no difference"], 0, "writeln ends the line; write keeps the cursor on the same line."] },
    { at: 0.6, q: ["Which statement stores the number a user types in the variable Age?", ["readln(Age);", "writeln(Age);", "Age := readln;", "read Age"], 0, "readln reads a value from the keyboard into the variable."] },
    { at: 1, q: ["What does writeln('Total: ', Total); show when Total is 12?", ["Total: 12", "Total: Total", "'Total: ', 12", "12 Total"], 0, "The text in quotes is shown as it is, then the value of the variable."] }] },
  { s: 8, title: "The FOR loop in Pascal", yt: "FGkbZlQtPCM", by: "CAD with Mr Hew", lesson: "8.4", cps: [
    { at: 0.3, q: ["When is a FOR loop the best choice?", ["When you know how many times to repeat", "When you never know how many times", "Only for decisions", "Only for input"], 0, "FOR repeats a fixed number of times."] },
    { at: 0.6, q: ["How many times does for I := 1 to 5 do run?", ["5", "4", "6", "1"], 0, "I takes the values 1, 2, 3, 4 and 5."] },
    { at: 1, q: ["Why put begin and end around the loop's statements?", ["So that all of them repeat, not just the first", "To end the program", "To declare variables", "To print a blank line"], 0, "Without begin and end only the first statement is inside the loop."] }] }
];
