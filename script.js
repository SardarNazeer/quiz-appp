const quizData = [
  // --- Computer Basics ---
  { question: "What does 'IT' stand for?", a: "Information Technology", b: "Internet Technology", c: "Internal Transmission", d: "Interconnected Tools", correct: "a" },
  { question: "Which device is used for processing data?", a: "Monitor", b: "Keyboard", c: "CPU", d: "Printer", correct: "c" },
  { question: "Which of the following is not an input device?", a: "Mouse", b: "Keyboard", c: "Monitor", d: "Scanner", correct: "c" },
  { question: "What is the full form of 'CPU'?", a: "Central Processing Unit", b: "Control Processing Unit", c: "Central Performance Unit", d: "Central Peripheral Unit", correct: "a" },
  { question: "What is data?", a: "Processed information", b: "Raw facts and figures", c: "Meaningful output", d: "Stored results", correct: "b" },
  { question: "Which device is known as the brain of the computer?", a: "Mouse", b: "CPU", c: "Monitor", d: "RAM", correct: "b" },
  { question: "Which part of the computer is used for permanent storage?", a: "RAM", b: "ROM", c: "Hard Disk", d: "Cache", correct: "c" },
  { question: "What is the smallest unit of data in a computer?", a: "Bit", b: "Byte", c: "Kilobyte", d: "Megabyte", correct: "a" },
  { question: "What type of memory is volatile?", a: "ROM", b: "Hard Disk", c: "RAM", d: "DVD", correct: "c" },
  { question: "Which of the following is a system software?", a: "MS Word", b: "Windows", c: "Photoshop", d: "Chrome", correct: "b" },

  // --- MS Office ---
  { question: "MS Word is a ______ software.", a: "Spreadsheet", b: "Presentation", c: "Word Processing", d: "Database", correct: "c" },
  { question: "Which shortcut key is used to copy text in MS Word?", a: "Ctrl + X", b: "Ctrl + C", c: "Ctrl + V", d: "Ctrl + Z", correct: "b" },
  { question: "In MS Excel, what is a cell?", a: "An intersection of a row and a column", b: "A sheet name", c: "A chart", d: "A macro", correct: "a" },
  { question: "Which function is used to add values in Excel?", a: "SUM()", b: "ADD()", c: "TOTAL()", d: "COUNT()", correct: "a" },
  { question: "In PowerPoint, a new slide can be inserted using which shortcut?", a: "Ctrl + N", b: "Ctrl + M", c: "Ctrl + S", d: "Ctrl + L", correct: "b" },
  { question: "Which of these is used to change text style in Word?", a: "Home tab", b: "Insert tab", c: "Design tab", d: "View tab", correct: "a" },
  { question: "In MS Excel, what does 'Ctrl + S' do?", a: "Save file", b: "Sort data", c: "Select all", d: "Split window", correct: "a" },
  { question: "Which file extension is used for PowerPoint presentations?", a: ".docx", b: ".xlsx", c: ".pptx", d: ".txt", correct: "c" },
  { question: "In MS Word, which feature checks for spelling mistakes?", a: "AutoCorrect", b: "Find", c: "Replace", d: "Zoom", correct: "a" },
  { question: "What is MS Excel primarily used for?", a: "Editing photos", b: "Word processing", c: "Calculations & data analysis", d: "Making presentations", correct: "c" },

  // --- Internet & Networking ---
  { question: "What does URL stand for?", a: "Universal Resource Locator", b: "Uniform Resource Locator", c: "Unified Retrieval Link", d: "Universal Retrieval Locator", correct: "b" },
  { question: "Which protocol is used to access web pages?", a: "FTP", b: "SMTP", c: "HTTP", d: "SNMP", correct: "c" },
  { question: "What is the main function of a router?", a: "Store data", b: "Connect networks", c: "Provide electricity", d: "Print data", correct: "b" },
  { question: "What does LAN stand for?", a: "Local Access Network", b: "Large Area Network", c: "Local Area Network", d: "Linked Area Network", correct: "c" },
  { question: "Which device connects computers in a local network?", a: "Switch", b: "Scanner", c: "Projector", d: "Printer", correct: "a" },
  { question: "What does Wi-Fi stand for?", a: "Wireless Fidelity", b: "Wide Fidelity", c: "Wireless File", d: "Wide Frequency", correct: "a" },
  { question: "Which company developed the web browser 'Chrome'?", a: "Microsoft", b: "Apple", c: "Google", d: "Mozilla", correct: "c" },
  { question: "Email is based on which protocol?", a: "SMTP", b: "FTP", c: "HTTP", d: "IP", correct: "a" },
  { question: "Which of the following is a search engine?", a: "Google", b: "Facebook", c: "Twitter", d: "YouTube", correct: "a" },
  { question: "What is the full form of IP?", a: "Internet Provider", b: "Internet Protocol", c: "Internet Process", d: "Internal Program", correct: "b" },

  // --- Operating Systems ---
  { question: "Which one is an example of an operating system?", a: "Windows 10", b: "MS Word", c: "Google", d: "Chrome", correct: "a" },
  { question: "Which part of the OS manages memory?", a: "Kernel", b: "Shell", c: "Driver", d: "BIOS", correct: "a" },
  { question: "Linux is an example of ______.", a: "Application Software", b: "System Software", c: "Programming Language", d: "Hardware", correct: "b" },
  { question: "What is the main function of an OS?", a: "Run applications", b: "Manage hardware and software", c: "Provide internet", d: "Control display", correct: "b" },
  { question: "Which of these is open-source OS?", a: "Windows", b: "macOS", c: "Linux", d: "Chrome", correct: "c" },
  { question: "The user interface of an OS can be:", a: "CLI or GUI", b: "Only CLI", c: "Only GUI", d: "None", correct: "a" },
  { question: "Which key combination opens Task Manager in Windows?", a: "Ctrl + Alt + Delete", b: "Alt + F4", c: "Ctrl + S", d: "Shift + Tab", correct: "a" },
  { question: "In Windows, files are organized into ______.", a: "Folders", b: "Lists", c: "Tables", d: "Records", correct: "a" },
  { question: "What is the extension of a Windows executable file?", a: ".exe", b: ".txt", c: ".docx", d: ".dll", correct: "a" },
  { question: "Which command is used to copy files in DOS?", a: "COPY", b: "PASTE", c: "CUT", d: "MOVE", correct: "a" },

  // --- Programming & Database ---
  { question: "What does HTML stand for?", a: "Hyper Text Markup Language", b: "HighText Machine Language", c: "Hyper Transfer Markup Logic", d: "Hyperlink Transfer Mode Language", correct: "a" },
  { question: "Which of the following is a programming language?", a: "HTTP", b: "Python", c: "Wi-Fi", d: "Linux", correct: "b" },
  { question: "In programming, variables are used to ______.", a: "Store data", b: "Display output", c: "Connect networks", d: "Compile code", correct: "a" },
  { question: "What symbol is used to end a statement in C language?", a: ".", b: ":", c: ";", d: "#", correct: "c" },
  { question: "Which of these is a database management system?", a: "Oracle", b: "MS Paint", c: "Notepad", d: "Excel", correct: "a" },
  { question: "SQL is used for ______.", a: "Web design", b: "Database management", c: "Graphics", d: "Networking", correct: "b" },
  { question: "Which HTML tag is used for inserting a line break?", a: "<p>", b: "<br>", c: "<hr>", d: "<line>", correct: "b" },
  { question: "Which one is a client-side scripting language?", a: "Python", b: "JavaScript", c: "C#", d: "PHP", correct: "b" },
  { question: "Which symbol is used for comments in JavaScript?", a: "//", b: "#", c: "/*", d: "<!--", correct: "a" },
  { question: "Which tag is used to display images in HTML?", a: "<img>", b: "<src>", c: "<image>", d: "<pic>", correct: "a" },

  // --- Cybersecurity & IT Awareness ---
  { question: "Which of the following is a computer virus?", a: "Trojan Horse", b: "Google Chrome", c: "Firewall", d: "RAM", correct: "a" },
  { question: "Which one is used to protect a computer from viruses?", a: "Antivirus software", b: "Compiler", c: "Driver", d: "BIOS", correct: "a" },
  { question: "What is phishing?", a: "A cyber attack through fake emails", b: "A data storage technique", c: "File compression", d: "System backup", correct: "a" },
  { question: "Which is a strong password example?", a: "12345", b: "qwerty", c: "Pa$$w0rd!", d: "name123", correct: "c" },
  { question: "Which key is used to refresh a webpage?", a: "F5", b: "F1", c: "F2", d: "F8", correct: "a" },
  { question: "Which of the following is not a search engine?", a: "Yahoo", b: "Bing", c: "WhatsApp", d: "DuckDuckGo", correct: "c" },
  { question: "The main function of a firewall is to ______.", a: "Filter network traffic", b: "Store data", c: "Scan viruses", d: "Print files", correct: "a" },
  { question: "Which of these is used for video conferencing?", a: "Zoom", b: "Excel", c: "Word", d: "PowerPoint", correct: "a" },
  { question: "Which shortcut is used to undo an action?", a: "Ctrl + Y", b: "Ctrl + Z", c: "Ctrl + U", d: "Ctrl + X", correct: "b" },
  { question: "Cloud computing means ______.", a: "Using internet-based storage and services", b: "Using local servers only", c: "Using floppy disks", d: "Using CD drives", correct: "a" },
];

const quiz = document.getElementById("quiz");
const answerEls = document.querySelectorAll(".answer");
const questionEl = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;
}

function deselectAnswers() {
  answerEls.forEach(answerEl => answerEl.checked = false);
}

function getSelected() {
  let answer;
  answerEls.forEach(answerEl => {
    if (answerEl.checked) {
      answer = answerEl.id;
    }
  });
  return answer;
}

submitBtn.addEventListener("click", () => {
  const answer = getSelected();
  if (answer) {
    if (answer === quizData[currentQuiz].correct) {
      score++;
    }
    currentQuiz++;
    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      quiz.innerHTML = `
        <h2>You answered ${score}/${quizData.length} questions correctly.</h2>
        <button onclick="location.reload()">Restart Quiz</button>
      `;
    }
  }
});
