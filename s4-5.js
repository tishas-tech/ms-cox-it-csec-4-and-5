// Sections 4 and 5
L("4.1", "Creating and formatting documents", [1, 2], 4, {
  out: ["Create a document from typed text, imported text and inserted objects", "Apply font, paragraph and list formatting", "Set page layout, headers, footers, footnotes and endnotes"],
  start: "Show the same notice twice, once unformatted and once well formatted. Ask which people would read, and list the differences.",
  res: "Word processor, unformatted text file, sample image",
  s: [
    ["Building a document from several sources", "steps", [["Type", "Enter the text with a keyboard"], ["Import", "Insert text from another file"], ["Combine", "Join documents into one"], ["Insert", "Add images, shapes, tables or charts"]], "Demonstrate Insert, Object, Text from File."],
    ["Text and paragraph formatting", "table", [["Feature", "Use"], ["Font type and size", "Set the tone and make text readable"], ["Bold, italics, underline, highlight", "Emphasise key words"], ["Superscript and subscript", "x² and H₂O"], ["Justification", "Align left, right, centre or full"], ["Line spacing", "Single, 1.5 or double"], ["Bullets and numbers", "Lists and ordered steps"]], "Use numbers when order matters and bullets when it does not."],
    ["Page layout", "table", [["Setting", "Choices"], ["Margins", "Space between the text and the page edge"], ["Orientation", "Portrait or landscape"], ["Paper size", "Letter, legal, A4"], ["Tabs", "Line up text at set positions"], ["Page and section breaks", "Start a new page, or change layout part-way"]], "A section break allows one landscape page in a portrait document."],
    ["Headers, footers and notes", "terms", [["Header", "Text repeated at the top of pages"], ["Footer", "Text repeated at the bottom, often page numbers"], ["Footnote", "A note at the bottom of the same page"], ["Endnote", "A note at the end of the document"]], "Show how the page number field updates automatically."]
  ],
  act: ["Village council newsletter", ["Open the unformatted text supplied by the teacher.", "Import a second text file and insert an image with text wrapped around it.", "Apply heading, body, bullet and spacing formats from the specification.", "Set 1-inch margins, a header with the title and a footer with page numbers.", "Add one footnote, save and submit."], "Formatted two-page newsletter"],
  sup: "Provide a finished printed sample to copy.", ext: "Add a landscape section for a wide table without changing the other pages.",
  q: [["Text repeated at the top of every page is a", ["footnote", "header", "margin", "tab"], 1, "Headers appear at the top."], ["Which format is needed for the 2 in H₂O?", ["Superscript", "Italics", "Subscript", "Justify"], 2, "It sits below the line."], ["Which feature allows one landscape page in a portrait document?", ["Section break", "Line spacing", "Bullets", "Highlight"], 0, "Each section can have its own layout."], ["Which alignment gives straight left and right edges?", ["Left", "Centre", "Right", "Full justification"], 3, "Spacing is adjusted so both edges line up."]],
  w: [["Distinguish between a footnote and an endnote.", 2, "A footnote is at the bottom of the page containing the reference (1); an endnote is at the end of the document or section (1)."], ["List the steps to combine text from another file into the current document.", 3, "Place the cursor (1); choose Insert, then Text from File or Object (1); select the file and insert (1)."]],
  hw: "Format a one-page notice for a real community event using at least six features."
});

L("4.2", "Editing, tables, columns and review tools", [3, 4], 3, {
  out: ["Use editing features including search and replace", "Create and format tables and columns", "Use spell check, thesaurus, word count, track changes and comments"],
  start: "Give a paragraph in which the name 'Mr. Ali' appears 20 times and must become 'Ms. Ali'. Ask for the fastest method.",
  res: "Word processor, paragraph with planted errors",
  s: [
    ["Editing tools", "table", [["Tool", "What it does"], ["Drag and drop", "Moves selected text with the mouse"], ["Cut, copy and paste", "Moves or duplicates using the clipboard"], ["Search and replace", "Finds text and changes it throughout"], ["Undo and redo", "Reverses or repeats the last action"]], "Warn about Replace All: replacing 'he' also changes 'the'. Match whole word solves this."],
    ["Working with tables", "list", ["Insert a table with the required rows and columns", "Insert or delete rows and columns", "Split or merge cells", "Set text direction, borders and shading", "Adjust cell margins, column width and row height"], "Merging a full row makes a title row."],
    ["Newspaper columns", "terms", [["Columns", "Text flows down one column and on to the next"], ["Column break", "Forces text to start in the next column"], ["Line between", "Draws a line that separates columns"], ["Drop cap", "A large first letter that starts a story"]], "Place the heading in its own one-column section above the columns."],
    ["Review tools", "table", [["Tool", "Use", "Limitation"], ["Spelling and grammar check", "Finds likely errors", "Misses 'form' typed for 'from'"], ["Thesaurus", "Suggests words of similar meaning", "The word may not suit the context"], ["Word count", "Checks length", "Counts, but does not judge quality"], ["Track changes", "Shows edits to accept or reject", "Must be turned on first"], ["Comments", "Adds notes without changing text", "Must be removed before final printing"]], "Proofreading is still needed after a spell check."]
  ],
  act: ["Peer editor", ["Write a 100-word school sports report in two columns.", "Add a results table with a merged title row.", "Swap files, turn on track changes, make five edits and leave two comments.", "The author accepts or rejects each change and explains one rejection."], "Edited report showing a table and columns"],
  sup: "Provide the report text ready to format.", ext: "Compare two versions of a document and combine the reviewers' changes.",
  q: [["Which tool changes every 'colour' to 'color' at once?", ["Thesaurus", "Word count", "Drag and drop", "Search and replace"], 3, "It changes all matching text."], ["Joining two cells into one is called", ["merging", "splitting", "sorting", "wrapping"], 0, "Merge combines cells."], ["Which tool lets an author accept or reject edits?", ["Spell check", "Track changes", "Thesaurus", "Undo"], 1, "Edits are recorded for review."], ["Which error would a spell checker miss?", ["Recieve", "Teh", "Their used for there", "Computr"], 2, "Both are correctly spelled words."]],
  w: [["Give TWO reasons why a document should be proofread after spell checking.", 2, "Correctly spelled but wrong words are missed (1); facts or missing words are not detected (1)."], ["Explain how track changes helps a group editing one document.", 3, "Shows each edit (1), identifies who made it (1), and allows changes to be accepted or rejected (1)."]],
  hw: "Edit a classmate's paragraph with track changes and return it with two helpful comments."
});

L("4.3", "Protecting documents and tables of contents", [5, 6], 2, {
  out: ["Apply autosave, backup and password protection", "Restrict editing in a document", "Generate and update an automatic table of contents"],
  start: "Ask who has ever lost an assignment. List the causes, then sort them into those a password would prevent and those a backup would prevent.",
  res: "Word processor, multi-page unformatted report",
  s: [
    ["Ways to protect a document", "table", [["Feature", "Protects against"], ["Autosave", "Power cut or crash"], ["Backup copy", "Lost, damaged or deleted file"], ["Password to open", "Unauthorised reading"], ["Password to modify", "Unauthorised changes"], ["Editing restrictions", "Changes other than those allowed"]], "A forgotten password can lock out the owner. Teach students to store it safely."],
    ["Making a table of contents", "steps", [["Mark headings", "Apply Heading 1, 2 and 3 styles"], ["Place cursor", "Click where the contents should go"], ["Insert", "References, then Table of Contents"], ["Update", "Refresh after any change"]], "Typing a contents list by hand is not accepted as an automatic one."],
    ["Why use heading styles?", "list", ["The software can find the headings", "Every heading looks the same", "Page numbers are filled in automatically", "Readers can click to jump to a section"], "Change a heading and update the table to show the effect."]
  ],
  act: ["Protect the report", ["Open the multi-page report and apply Heading 1 and Heading 2 styles.", "Insert an automatic table of contents on page 1.", "Add a new heading, then update the table.", "Set a password to modify, and save a backup in another folder.", "Test the file on a partner's computer."], "Protected report with a working table of contents"],
  sup: "Mark the headings in colour on a printed copy.", ext: "Allow readers to fill in only one part of the document.",
  q: [["Before inserting an automatic table of contents, you must", ["apply heading styles", "add a password", "print the file", "insert columns"], 0, "The table is built from the styles."], ["Which feature reduces loss during a power cut?", ["Password", "Thesaurus", "Autosave", "Header"], 2, "It saves at regular intervals."], ["A password to modify", ["hides the file", "allows reading but limits changes", "deletes the file", "prints the file"], 1, "People can still open a read-only copy."]],
  w: [["Describe how to update a table of contents after adding a section.", 2, "Select the table or References tab and choose Update Table (1); update the entire table (1)."], ["Recommend TWO features to protect a confidential exam paper and justify each.", 4, "Password to open (1), stops unauthorised reading (1); backup copy (1), allows recovery if the file is lost (1)."]],
  hw: "Add heading styles and a table of contents to a report you wrote for another subject."
});

L("4.4", "Mail merge", [7], 3, {
  out: ["Explain the purpose of mail merge", "Create a data source and a primary document", "Merge to letters, and select or filter recipients"],
  start: "Ask how long it would take to type 300 letters that differ only in name and address. Estimate it together.",
  res: "Word processor, spreadsheet or table for the data source",
  s: [
    ["The parts of a mail merge", "terms", [["Primary document", "The letter with text that stays the same"], ["Data source", "A table holding details that change for each person"], ["Merge field", "A placeholder such as «FirstName»"], ["Merged document", "The finished letters, one for each record"]], "Two files go in and one set of letters comes out."],
    ["Steps in a mail merge", "steps", [["Prepare data", "One row per person, with headings"], ["Write letter", "Type the standard text"], ["Insert fields", "Place fields where details change"], ["Preview and merge", "Check, then finish"]], "Save the primary document before merging."],
    ["Example data source", "table", [["Title", "FirstName", "LastName", "Town"], ["Ms", "Keisha", "Ramdeen", "Arima"], ["Mr", "Andre", "Joseph", "San Fernando"], ["Mrs", "Lisa", "Mohammed", "Chaguanas"]], "Row 1 holds the field names. These people are invented for the example."],
    ["Common errors and fixes", "table", [["Problem", "Fix"], ["Names run together", "Type a space between the fields"], ["Field names appear in the letters", "Use Preview Results, or finish the merge"], ["Blank lines", "Check for missing data in the source"], ["Wrong people included", "Filter or edit the recipient list"]], "Have students cause and then fix the spacing error."]
  ],
  act: ["PTA meeting letters", ["Create a data source with at least six invented parents and five fields.", "Write a letter inviting them to a meeting.", "Insert the merge fields for the address and greeting.", "Preview, then filter to one town.", "Merge to a new document and save all three files."], "Data source, primary document and merged letters"],
  sup: "Provide the letter with gaps for fields.", ext: "Use an IF rule to show a different meeting time for each form class.",
  q: [["The file containing names and addresses is the", ["primary document", "data source", "template", "footer"], 1, "It holds the changing details."], ["«Town» in a letter is a", ["bullet", "header", "merge field", "footnote"], 2, "It is replaced with data from each record."], ["How many letters result from 45 records with no filter?", ["1", "2", "90", "45"], 3, "One letter is produced for each record."], ["Which should be done before the final merge?", ["Preview the results", "Delete the data source", "Remove all fields", "Add a password"], 0, "Preview shows errors early."]],
  w: [["Name and describe the TWO files needed for a mail merge.", 4, "Primary document (1): standard text and merge fields (1). Data source (1): the records inserted for each person (1)."], ["Give TWO benefits of mail merge for a school office.", 2, "Saves typing time (1); reduces errors, or letters are personalised (1)."]],
  hw: "Plan a mail merge for a sports day: list the fields and write the letter with fields in place."
});

L("4.5", "Fillable electronic forms", [8], 2, {
  out: ["Identify content controls", "Select controls for different types of data", "Create and protect a fillable form"],
  start: "Compare a paper form with crossed-out answers and an online form. Ask how the online one prevents mistakes.",
  res: "Word processor with the Developer tab enabled",
  s: [
    ["Content controls", "table", [["Control", "Best for", "Example"], ["Text box", "Short typed answers", "Name"], ["Check box", "Choosing any number of options", "Subjects taken"], ["Option button", "Choosing exactly one", "Yes or No"], ["Drop-down list", "One choice from a long list", "Form class"], ["Date picker", "Dates in one format", "Date of birth"], ["Command button", "Carrying out an action", "Submit"]], "Ask which control suits 'Gender', 'Hobbies' and 'Country'."],
    ["Building the form", "steps", [["Plan", "List the data needed"], ["Lay out", "Use a table to line up labels"], ["Add controls", "Insert from the Developer tab"], ["Protect", "Restrict editing to filling in forms"]], "Show how to turn on the Developer tab first."],
    ["Signs of a good form", "list", ["Clear title and instructions", "Only necessary questions", "Labels beside each control", "Choices instead of typing where possible", "Tested by another person"], "Fewer typed answers means fewer errors to validate."]
  ],
  act: ["Club registration form", ["Plan six pieces of data for a school club.", "Lay out the form in a table.", "Use at least four different controls.", "Restrict editing to filling in forms.", "Ask a partner to complete it, then improve one thing."], "Protected fillable form"],
  sup: "Provide a paper sketch of the form to follow.", ext: "Add help text to controls and set default values.",
  q: [["Which control allows several choices?", ["Option button", "Date picker", "Check box", "Command button"], 2, "Any number of check boxes can be ticked."], ["The best control for choosing one of 15 form classes is a", ["drop-down list", "text box", "check box", "command button"], 0, "It saves space and prevents typing errors."], ["Why restrict editing on a form?", ["To print faster", "To change fonts", "To add columns", "So users fill in fields without changing labels"], 3, "The layout stays intact."]],
  w: [["Select a suitable control for (a) date of appointment, (b) allergies from a list, (c) patient name.", 3, "Date picker (1); check boxes (1); text box (1)."], ["Give TWO advantages of an electronic form over a paper form.", 2, "Any two: fewer errors, easy to read, no re-typing, quick to send or store (1 each)."]],
  hw: "Design on paper a fillable form for borrowing library books. Label each control."
});

L("4.6", "Planning a website", [9], 2, {
  out: ["State the purpose and audience of a website", "Plan up to three pages with suitable content", "Draw a layout showing navigation"],
  start: "Open two sites for different audiences, such as a children's game site and a bank. List three differences in design.",
  res: "Storyboard sheets, sample websites",
  s: [
    ["Four planning questions", "steps", [["Why?", "Reason for the site"], ["Who?", "The intended audience"], ["How many?", "Number of pages, up to three"], ["What?", "Content and layout of each page"]], "The plan is written before any software is opened."],
    ["Audience shapes design", "table", [["Audience", "Suitable design"], ["Young children", "Large pictures, bright colours, few words"], ["Customers", "Clear prices, contact details, easy menus"], ["Older adults", "Large text, high contrast, simple layout"], ["Students", "Short sections, links to resources"]], "Ask students to justify a colour choice for each audience."],
    ["Parts of a page layout", "terms", [["Banner or logo", "Identifies the site"], ["Navigation bar", "Links to the other pages"], ["Content area", "Main text and images"], ["Footer", "Contact details and copyright"]], "Keep the logo and navigation in the same place on every page."],
    ["Example site plan", "table", [["Page", "Content", "Links to"], ["Home", "Welcome, logo, purpose", "Services, Contact"], ["Services", "Descriptions and prices", "Home, Contact"], ["Contact", "Email, map, opening hours", "Home, Services"]], "This is a complete three-page plan. Use it as the model for the activity."]
  ],
  act: ["Storyboard a site", ["Choose a client: a roti shop, a sports club or a hairdresser.", "Write the purpose and audience in two sentences.", "Sketch up to three pages with logo, navigation and content areas.", "Draw arrows to show the links.", "Present to another pair and improve from feedback."], "Complete storyboard with purpose and audience"],
  sup: "Provide page templates with boxes to label.", ext: "Adapt the design for users on a small phone screen.",
  q: [["Which should be decided FIRST?", ["Purpose of the site", "Font colour", "Background music", "Animation"], 0, "Every other decision depends on it."], ["Links to other pages are usually found in the", ["footer note", "margin", "navigation bar", "title bar"], 2, "It guides users around the site."], ["Which design best suits older adults?", ["Tiny text", "Large text with high contrast", "Flashing images", "Hidden menus"], 1, "It is easier to read and use."]],
  w: [["State THREE things to consider when planning a website.", 3, "Any three: reason, audience, number of pages, content, layout (1 each)."], ["Describe TWO design features suitable for a primary school website and justify each.", 4, "Feature named (1) and linked to the audience (1), twice."]],
  hw: "Complete a neat storyboard ready for building in the next lesson."
});

L("4.7", "Building, linking and evaluating web pages", [10, 11, 12], 4, {
  out: ["Create simple web pages using design software", "Insert hyperlinks to pages, bookmarks, email and files", "Evaluate a website for accuracy, usability and display"],
  start: "Show a page with a broken link, an old date and unreadable colours. Give students one minute to find what is wrong.",
  res: "Web design software or a word processor that saves as a web page, completed storyboards",
  s: [
    ["Creating the pages", "steps", [["Folder", "Make one folder for all files"], ["Home page", "Save it first, often as index"], ["Insert", "Add text, images and tables"], ["Repeat", "Build the other pages in the same style"]], "The syllabus does not require HTML coding. Moving files after linking breaks the links."],
    ["Design features", "list", ["Use one or two fonts throughout", "Choose text and background with strong contrast", "Compress images so pages load quickly", "Use a table to control layout", "Repeat the logo and menu on every page"], "Consistency makes a site look professional."],
    ["Types of hyperlink", "table", [["Links to", "Example"], ["Another page", "Home to Services"], ["A place on the same page", "Back to top, using a bookmark"], ["An email address", "Contact us"], ["A user-created file", "Price list in a spreadsheet"]], "Students should produce all four in the activity."],
    ["Evaluating a website", "table", [["Check", "How"], ["Accuracy", "Are facts, spelling and dates correct?"], ["Usability", "Can a test audience find things easily?"], ["Display", "Does it appear correctly in different browsers?"], ["Links", "Does every link open the right place?"], ["Currency", "Is the content up to date?"]], "Test with someone who did not build the site."]
  ],
  act: ["Build and test", ["Build the site from your storyboard, with a logo and navigation on each page.", "Insert all four types of hyperlink.", "Swap with a partner who completes the evaluation checklist.", "Fix two faults and record what you changed."], "Working website and a completed evaluation checklist"],
  sup: "Build one page using a template.", ext: "Recommend improvements for someone using a screen reader.",
  q: [["A 'Back to top' link uses", ["an email link", "a bookmark on the same page", "a file link", "a footer"], 1, "It points to a location on the page."], ["Why keep all site files in one folder?", ["To use more memory", "To hide the site", "To avoid printing", "So links and images keep working"], 3, "Links depend on file locations."], ["The best people to test usability are", ["members of the intended audience", "only the designer", "only the printer", "nobody"], 0, "They show how real users behave."], ["Which is a check of accuracy?", ["Page loads in two seconds", "Menu is on the left", "Prices and dates are correct", "Images are large"], 2, "Accuracy concerns correct content."]],
  w: [["List THREE different destinations a hyperlink can have.", 3, "Another page or site (1); location on the same page (1); email address or file (1)."], ["Describe how to evaluate a website before it is published.", 4, "Test all links (1); ask a test audience (1); check spelling, facts and dates (1); view in different browsers or devices (1)."]],
  hw: "Evaluate a real local website with the five checks and suggest two improvements."
});

L("5.1", "Spreadsheet basics and formulae", [1, 2, 4], 3, {
  out: ["Explain the purpose of a spreadsheet", "Use correct spreadsheet terminology", "Write arithmetic formulae, including brackets"],
  start: "Give a shopping list with prices and quantities. Students total it by hand, then the price of one item changes. Ask what must be redone.",
  res: "Spreadsheet software, shopping list data",
  s: [
    ["Why use a spreadsheet?", "list", ["Organises numbers in rows and columns", "Calculates automatically", "Recalculates when a value changes", "Answers 'what if' questions", "Turns figures into charts"], "Change one price and show the total updating."],
    ["Key terminology", "terms", [["Workbook", "A file containing one or more worksheets"], ["Worksheet", "One page of rows and columns"], ["Cell address", "Column letter then row number, such as B3"], ["Range", "A block of cells, such as B2:B10"], ["Label and value", "Text; and a number used in calculations"], ["Formula and function", "An instruction starting with =; and a built-in formula"]], "Quiz cell addresses by pointing at the projected sheet."],
    ["Operators and order", "table", [["Operator", "Meaning", "Example"], ["+  −", "Add, subtract", "=B2+C2"], ["*  /", "Multiply, divide", "=B2*C2"], ["^", "Power", "=B2^2"], ["( )", "Done first", "=(B2+C2)*D2"]], "Order: brackets, powers, multiply and divide, then add and subtract."],
    ["Do the brackets matter?", "table", [["B2", "C2", "D2", "Formula", "Result"], ["10", "5", "2", "=B2+C2*D2", "20"], ["10", "5", "2", "=(B2+C2)*D2", "30"]], "Ask for predictions before showing the results."]
  ],
  act: ["School café order", ["Enter item, price and quantity for eight items.", "Calculate each cost with a formula.", "Find a subtotal by adding cells.", "Apply a 10% discount to the subtotal with a formula that uses brackets.", "Change two prices and check that the results update."], "Working café worksheet"],
  sup: "Provide the headings and the first formula.", ext: "Work out the price needed to make a profit of $200.",
  q: [["The intersection of a row and column is a", ["workbook", "cell", "range", "label"], 1, "Each cell has its own address."], ["Which is a valid formula?", ["B2+C2", "Total B2", "=B2+C2", "+=B2"], 2, "Formulae begin with an equals sign."], ["If A1 is 4 and B1 is 3, what is =(A1+B1)*2?", ["14", "10", "11", "24"], 0, "(4 + 3) × 2 = 14."], ["Which is a range?", ["A1", "SUM", "Sheet1", "A1:A9"], 3, "It names a block of cells."]],
  w: [["Give TWO advantages of a spreadsheet over manual calculation.", 2, "Automatic recalculation (1); speed or accuracy (1)."], ["Cost is in B2 and quantity in C2. Write a formula for the total cost after a 15% discount.", 3, "=B2*C2*(1-0.15), or =B2*C2*0.85. B2*C2 (1); correct discount (1); starts with = and is accurate (1)."]],
  hw: "Create a weekly budget on paper with cell addresses and write the formula for each total."
});

L("5.2", "Spreadsheet functions", [3], 3, {
  out: ["Use SUM, AVERAGE, MAX, MIN, COUNT, COUNTA, COUNTIF and DATE", "Use IF to make decisions", "Use VLOOKUP and PMT to solve problems"],
  start: "Display 30 marks. Ask how to find the highest, the average and the number who passed without checking one by one.",
  res: "Spreadsheet software, class marks file with invented names",
  s: [
    ["Statistical functions", "table", [["Function", "Returns", "Example"], ["SUM", "Total", "=SUM(C2:C31)"], ["AVERAGE", "Mean", "=AVERAGE(C2:C31)"], ["MAX and MIN", "Highest and lowest", "=MAX(C2:C31)"], ["COUNT", "How many cells contain numbers", "=COUNT(C2:C31)"], ["COUNTA", "How many cells are not empty", "=COUNTA(A2:A31)"], ["COUNTIF", "How many meet a condition", "=COUNTIF(C2:C31,\">=50\")"]], "COUNT ignores text; COUNTA does not."],
    ["Making decisions with IF", "table", [["Part", "In =IF(C2>=50,\"Pass\",\"Fail\")"], ["Condition", "C2>=50"], ["If true", "\"Pass\""], ["If false", "\"Fail\""]], "Text needs quotation marks; numbers do not."],
    ["Looking up values with VLOOKUP", "table", [["Argument", "Meaning", "In =VLOOKUP(A2,F2:G6,2,FALSE)"], ["Lookup value", "What to find", "A2"], ["Table", "Where to look", "F2:G6"], ["Column number", "Which column to return", "2"], ["Match type", "FALSE for an exact match", "FALSE"]], "The lookup value must be in the first column of the table. Make the table absolute before copying."],
    ["Loan payments with PMT", "table", [["Argument", "Meaning", "Loan of $12,000, 9% a year, 2 years"], ["Rate", "Interest per period", "9%/12"], ["Number of periods", "Total payments", "2*12"], ["Present value", "Amount borrowed", "12000"], ["Formula", "", "=PMT(9%/12,2*12,12000)"], ["Result", "Payment each month", "−548.22"]], "The result is negative because money is paid out. Rate and periods must both be monthly."],
    ["Dates", "list", ["=TODAY() returns the current date", "=DATE(2026,5,14) builds a date from year, month and day", "Subtracting two dates gives the number of days between them"], "If a date shows as a number, change the cell format."]
  ],
  act: ["Mark sheet analyst", ["Open the marks file of 20 invented students.", "Find the total, average, highest and lowest mark.", "Use COUNTIF to count passes.", "Use IF to display Pass or Fail.", "Use VLOOKUP with a grade table to return each student's grade."], "Completed mark sheet with seven functions"],
  sup: "Supply function cards showing the pattern of each function.", ext: "Compare monthly payments for a 3-year and a 5-year car loan.",
  q: [["Which function counts cells that contain numbers only?", ["COUNTA", "SUM", "COUNT", "MAX"], 2, "COUNT ignores text and blanks."], ["What does =IF(B2>10,\"High\",\"Low\") show when B2 is 10?", ["Low", "High", "10", "Error"], 0, "10 is not greater than 10."], ["Which function finds a price from a product code?", ["PMT", "MIN", "DATE", "VLOOKUP"], 3, "It looks up a value in a table."], ["In PMT for monthly payments, a yearly rate must be", ["multiplied by 12", "divided by 12", "left out", "added to the loan"], 1, "The rate must match the payment period."]],
  w: [["Write a function to count how many values in D2:D50 are below 40.", 2, "=COUNTIF(D2:D50,\"<40\"): function and range (1), criterion (1)."], ["Staff earning over $5000 (in C2) pay 10% tax; others pay nothing. Write a formula for the tax.", 4, "=IF(C2>5000,C2*10%,0): IF (1), condition (1), true part (1), false part (1)."]],
  hw: "Write the function you would use for eight everyday questions set by the teacher."
});

L("5.3", "Addressing, copying and editing the sheet", [5, 6], 2, {
  out: ["Distinguish relative, absolute and named-range addressing", "Replicate formulae correctly", "Insert, delete and modify rows and columns"],
  start: "Copy a VAT formula down a column so that it gives zeros. Ask students to discover why.",
  res: "Spreadsheet software, price list",
  s: [
    ["Relative and absolute addresses", "table", [["Type", "Looks like", "When copied"], ["Relative", "B2", "Changes to suit its new position"], ["Absolute", "$B$2", "Always refers to the same cell"], ["Mixed", "$B2 or B$2", "Only one part changes"], ["Named range", "VatRate", "Always refers to the named cells"]], "The dollar sign locks what comes after it."],
    ["Copying =B2*$F$1 down", "table", [["Cell", "Formula", "What changed"], ["C2", "=B2*$F$1", "The original"], ["C3", "=B3*$F$1", "B2 became B3"], ["C4", "=B4*$F$1", "B3 became B4; F1 stayed"]], "Ask students to predict C10 before revealing."],
    ["Copy, move and delete", "table", [["Action", "Effect on a formula"], ["Copy", "Relative addresses change"], ["Move (cut and paste)", "The formula stays the same"], ["Delete a cell it uses", "Shows #REF!"], ["Clear a cell it uses", "Treated as empty or zero"]], "Demonstrate each and undo between them."],
    ["Rows and columns", "list", ["Insert: right-click the heading and choose Insert", "Delete: removes the row and its contents", "Resize: drag the boundary or double-click to fit", "##### means the column is too narrow", "Formulae adjust when rows are inserted"], "##### is not an error in the formula."]
  ],
  act: ["VAT price list", ["Enter ten items and prices, and put the VAT rate in one cell.", "Write one formula for VAT using an absolute address and copy it down.", "Name the rate cell and rewrite the formula with the name.", "Insert a new item in the middle and delete another.", "Change the rate and confirm that every row updates."], "Price list with correct replication"],
  sup: "Highlight the cell that must be locked.", ext: "Build a multiplication table with one mixed-address formula.",
  q: [["Which address does not change when copied?", ["B4", "$B$4", "B$4", "$B4"], 1, "Both the column and row are locked."], ["=A1+B1 in C1 is copied to C2. It becomes", ["=A1+B1", "=B1+C1", "=$A$1+B2", "=A2+B2"], 3, "Relative rows increase by one."], ["##### in a cell means", ["the column is too narrow", "the file is lost", "division by zero", "a wrong password"], 0, "Widen the column to see the number."], ["Which error appears if a referenced cell is deleted?", ["#####", "#NAME?", "#REF!", "#DIV/0!"], 2, "The reference no longer exists."]],
  w: [["Distinguish between relative and absolute addressing.", 2, "A relative address changes when copied (1); an absolute address stays fixed (1)."], ["Prices are in B2:B20 and the VAT rate is in E1. Write a formula for C2 that can be copied down, and explain it.", 3, "=B2*$E$1 (2). $E$1 is fixed so every row uses the same rate (1)."]],
  hw: "Predict the result of copying five given formulae, then check them on a computer."
});

L("5.4", "Formatting, sorting, filtering and pivot tables", [7], 3, {
  out: ["Format numbers appropriately", "Sort using primary and secondary keys", "Filter with complex criteria and create a pivot table"],
  start: "Show 200 sales records. Ask: which branch sold the most in March? Let students realise that scrolling is not a method.",
  res: "Spreadsheet software, sales dataset with invented records",
  s: [
    ["Number formats", "table", [["Format", "1234.5 appears as"], ["Currency", "$1,234.50"], ["Comma", "1,234.50"], ["Fixed, no decimals", "1235"], ["Percentage (0.25)", "25%"]], "Formatting changes the appearance, not the stored value."],
    ["Sorting with two keys", "table", [["Form (primary)", "Surname (secondary)", "Mark"], ["4A", "Ali", "71"], ["4A", "Baptiste", "64"], ["4B", "Charles", "80"], ["4B", "Singh", "58"]], "The secondary key arranges records that share the same primary key. Select every column first so rows stay together."],
    ["Filtering", "table", [["Need", "Criteria"], ["Form 4A only", "Form = 4A"], ["4A and passed", "Form = 4A AND Mark >= 50"], ["4A or 4B", "Form = 4A OR Form = 4B"], ["Complex", "Advanced filter with a criteria range"]], "In a criteria range, the same row means AND and different rows mean OR."],
    ["Pivot tables", "steps", [["Select data", "Include the headings"], ["Insert", "Choose PivotTable"], ["Drag fields", "Rows, columns and values"], ["Summarise", "Sum, count or average"]], "Create a frequency distribution by placing marks in rows and the count of marks in values, then group. Add a pivot chart."]
  ],
  act: ["Sales detective", ["Format the sales column as currency.", "Sort by branch and then by date.", "Filter one branch with sales over $500 and copy the result to a new sheet.", "Create a pivot table of total sales by branch and month.", "Add a pivot chart and answer five questions."], "Workbook with sorted, filtered and pivot sheets"],
  sup: "Use a set of 30 records and a step card.", ext: "Build a frequency distribution with groups of ten marks.",
  q: [["Sorting by class and then by surname uses surname as the", ["secondary key", "primary key", "filter", "foreign key"], 0, "It orders records within each class."], ["Filtering a list", ["deletes records", "changes values", "hides records that do not match", "adds columns"], 2, "The hidden records are still there."], ["Which tool summarises sales by branch and month?", ["Spell check", "Pivot table", "VLOOKUP", "Merge cells"], 1, "It groups and totals data."], ["0.4 formatted as a percentage shows", ["0.4%", "4%", "400%", "40%"], 3, "0.4 × 100 = 40%."]],
  w: [["Distinguish between sorting and filtering.", 2, "Sorting rearranges records (1); filtering displays only those that meet criteria (1)."], ["Describe how to create a pivot table showing the average mark for each form.", 4, "Select the data (1); insert a PivotTable (1); place Form in rows (1); place Mark in values, set to average (1)."]],
  hw: "Write three questions a shop owner could answer with a pivot table, naming the row and value fields."
});

L("5.5", "Charts", [8], 2, {
  out: ["Select a suitable chart for a data set", "Create column, bar, line and pie charts", "Label charts with titles, axes and data labels"],
  start: "Show a pie chart of daily temperatures for a month. Ask why it is a poor choice.",
  res: "Spreadsheet software, rainfall and survey data",
  s: [
    ["Which chart?", "table", [["Chart", "Best for", "Example"], ["Column", "Comparing categories", "Sales by branch"], ["Bar", "Comparing categories with long names", "Favourite dishes"], ["Line", "Change over time", "Monthly rainfall"], ["Pie", "Parts of a whole", "Share of a budget"]], "Pie charts need one series and only a few slices."],
    ["Example: books borrowed by form", "chart", { labels: ["Form 1", "Form 2", "Form 3", "Form 4", "Form 5"], values: [64, 52, 38, 45, 29], axis: "Books borrowed" }, "Invented data. Ask for the title, the axis labels and one conclusion."],
    ["Labels every chart needs", "terms", [["Chart title", "States what the chart shows"], ["Axis titles", "Name the category and the unit"], ["Data labels", "Show exact values or percentages"], ["Legend", "Needed when there is more than one series"]], "An unlabelled chart loses marks even when the data is right."],
    ["Creating a chart", "steps", [["Select", "Labels and values; use Ctrl for separate columns"], ["Insert", "Choose the chart type"], ["Label", "Add title, axes and data labels"], ["Place", "On the sheet or on its own chart sheet"]], "Selecting the total row by mistake is the most common error."]
  ],
  act: ["Chart clinic", ["Receive three data sets: rainfall, budget and survey.", "Choose and create a suitable chart for each.", "Add all the required labels.", "Write one conclusion under each chart.", "Critique a partner's chart using the four labels."], "Three labelled charts with conclusions"],
  sup: "Provide the chart type for the first data set.", ext: "Show two series on one chart and explain the relationship.",
  q: [["Which chart best shows change over twelve months?", ["Pie", "Line", "Table", "Legend"], 1, "Lines show trends over time."], ["Which chart shows parts of a whole?", ["Line", "Bar", "Column", "Pie"], 3, "Slices add to 100%."], ["When is a legend most useful?", ["When there are several data series", "When there is one bar", "When there is no title", "Never"], 0, "It identifies each series."]],
  w: [["State THREE labels that should be placed on a column chart.", 3, "Chart title, category axis title, value axis title, data labels (any three, 1 each)."], ["A student uses a pie chart to show a baby's weight each month. Explain why it is unsuitable and suggest a better chart.", 3, "The data shows change over time (1), not parts of a whole (1). Use a line chart (1)."]],
  hw: "Collect data from ten people and draw a fully labelled chart by hand."
});

L("5.6", "Working with multiple worksheets", [9], 2, {
  out: ["Insert, name and arrange worksheets", "Write formulae that link worksheets", "Solve a problem using several linked sheets"],
  start: "Ask how a business with three branches could see one total without retyping any figures.",
  res: "Spreadsheet software, three-branch data",
  s: [
    ["Why use more than one sheet?", "list", ["Keeps related data in one workbook", "Separates input, calculation and summary", "Updates the summary automatically", "Makes large problems easier to manage"], "Rename every tab. Sheet1 tells the reader nothing."],
    ["Linking sheets", "table", [["Task", "Formula"], ["Get a cell from another sheet", "=Arima!B10"], ["Sheet name with a space", "='San Fernando'!B10"], ["Add the same cell on three sheets", "=Arima!B10+Tobago!B10+'San Fernando'!B10"], ["Total a range on another sheet", "=SUM(Arima!B2:B9)"]], "Type = then click the other tab and cell; the software writes the reference."],
    ["Designing a workbook", "steps", [["Rates", "Prices and percentages"], ["Data", "One sheet for each branch or month"], ["Calculate", "Formulae that use the rates"], ["Summary", "Linked totals and a chart"]], "This is a good structure for a practical spreadsheet task."],
    ["Checking the links", "list", ["Change one input and watch the summary", "Compare a total with a manual calculation", "Look for #REF! after deleting or renaming", "Never type a figure that could be linked"], "A typed copy of a total becomes wrong as soon as the data changes."]
  ],
  act: ["Three-branch business", ["Create sheets named Rates, Arima, Tobago and Summary.", "Enter five products and quantities sold on each branch sheet.", "Calculate income using prices from Rates.", "Link branch totals to Summary and add a chart.", "Change one price and confirm that Summary changes."], "Linked workbook with summary chart"],
  sup: "Provide the workbook with the data already entered.", ext: "Use VLOOKUP across sheets to fetch prices.",
  q: [["Which formula reads cell C5 from a sheet called May?", ["=May!C5", "=C5!May", "=May:C5", "=C5.May"], 0, "The sheet name comes first, followed by !"], ["Why link instead of retyping a total?", ["It looks nicer", "It uses no cells", "It updates automatically", "It prints faster"], 2, "Changes flow to the linked cell."], ["A sheet name containing a space must be written", ["in capitals", "in single quotation marks", "in brackets", "backwards"], 1, "For example 'San Fernando'!B10."]],
  w: [["Write a formula on a Summary sheet to add cell D12 from sheets Jan and Feb.", 2, "=Jan!D12+Feb!D12 (one mark for each correct reference)."], ["Explain TWO benefits of using separate worksheets for a school's three terms.", 4, "Benefit (1) and explanation (1), twice; e.g. data is organised so errors are easier to find; a summary updates automatically."]],
  hw: "Plan a multi-sheet workbook for a school fundraiser. List the sheets and three linking formulae."
});
