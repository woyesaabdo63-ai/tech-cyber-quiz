const quizData = {
    cybersecurity: {
        icon: "🔐",
        name: "Cybersecurity",
        questions: [
            { question: "Which attack tricks users into revealing sensitive info through fake emails or websites?", options: ["DDoS Attack", "SQL Injection", "Phishing", "Brute Force"], answer: 2, explanation: "Phishing disguises malicious links or messages as trustworthy entities to steal credentials." },
            { question: "What does '2FA' stand for in account security?", options: ["Two-Firewall Access", "Two-Factor Authentication", "Total File Authorization", "Transfer File Algorithm"], answer: 1, explanation: "Two-Factor Authentication adds a second verification step beyond a password." },
            { question: "What type of malware locks a user's files and demands payment to unlock them?", options: ["Spyware", "Adware", "Ransomware", "Trojan"], answer: 2, explanation: "Ransomware encrypts victim files and demands a ransom payment for the decryption key." },
            { question: "Which vulnerability allows attackers to insert malicious SQL queries into input fields?", options: ["XSS", "CSRF", "SQL Injection", "Buffer Overflow"], answer: 2, explanation: "SQL Injection exploits improper input validation to manipulate backend databases." },
            { question: "What is the main purpose of Hashing passwords in a database?", options: ["To compress file size", "To convert passwords into irreversible fixed strings", "To speed up login", "To encrypt emails"], answer: 1, explanation: "Hashing turns plain text into a one-way cryptographic string so real passwords aren't exposed." },
            { question: "What does 'XSS' stand for in web application security?", options: ["XML System Security", "Cross-Site Scripting", "External Server Sync", "X-Ray Security Scan"], answer: 1, explanation: "Cross-Site Scripting (XSS) allows attackers to inject malicious scripts into trusted web pages." },
            { question: "What is a 'Zero-Day' vulnerability?", options: ["A virus that deletes data in 0 days", "A flaw unknown to the vendor with no patch available yet", "An expired SSL certificate", "A firewall misconfiguration"], answer: 1, explanation: "A zero-day is a newly discovered security flaw that hackers can exploit before a fix exists." },
            { question: "Which attack floods a server with massive traffic to make it unavailable to users?", options: ["Man-in-the-Middle", "DDoS", "Keylogging", "Credential Stuffing"], answer: 1, explanation: "Distributed Denial of Service (DDoS) overwhelms target servers using compromised devices." },
            { question: "What is the principle of 'Least Privilege'?", options: ["Giving all users admin access", "Giving users only the minimum access needed for their job", "Disabling guest accounts", "Using short passwords"], answer: 1, explanation: "Least Privilege limits user permissions strictly to what is necessary." },
            { question: "Which tool is widely used for network packet analysis and troubleshooting?", options: ["Photoshop", "Wireshark", "Docker", "Notepad++"], answer: 1, explanation: "Wireshark is the world's foremost network protocol analyzer." }
        ]
    },
    webdev: {
        icon: "💻",
        name: "Web Development",
        questions: [
            { question: "Which HTML tag is used to link an external JavaScript file?", options: ["<js>", "<script>", "<link>", "<javascript>"], answer: 1, explanation: "The <script src='file.js'></script> tag embeds or links executable JavaScript." },
            { question: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Syntax", "Colorful System Styles"], answer: 1, explanation: "CSS stands for Cascading Style Sheets, used to style and layout web pages." },
            { question: "Which HTTP status code means 'Page Not Found'?", options: ["200", "301", "404", "500"], answer: 2, explanation: "404 indicates that the server cannot find the requested resource." },
            { question: "In JavaScript, which keyword declares a variable that cannot be reassigned?", options: ["var", "let", "const", "static"], answer: 2, explanation: "'const' creates a block-scoped constant whose reference cannot be reassigned." },
            { question: "Which CSS layout module is best for 2-dimensional rows and columns?", options: ["Flexbox", "CSS Grid", "Float", "Inline-block"], answer: 1, explanation: "CSS Grid is designed specifically for two-dimensional layouts." },
            { question: "What does 'DOM' stand for in web browsers?", options: ["Data Object Mode", "Document Object Model", "Digital Ordinance Method", "Display Output Manager"], answer: 1, explanation: "The Document Object Model (DOM) represents the page structure for JavaScript." },
            { question: "Which HTTP method is typically used to send form data to create a new resource?", options: ["GET", "POST", "DELETE", "HEAD"], answer: 1, explanation: "POST submits data to be processed to create a new resource." },
            { question: "What does JSON stand for?", options: ["Java Standard Output Network", "JavaScript Object Notation", "Joined Server Online Node", "Java Source Open Name"], answer: 1, explanation: "JSON is a lightweight data-interchange format." },
            { question: "Which HTML attribute provides alternative text for an image if it fails to load?", options: ["title", "src", "alt", "href"], answer: 2, explanation: "The 'alt' attribute improves accessibility and displays text when images break." },
            { question: "What is the purpose of 'localStorage' in JavaScript?", options: ["Store data on a remote server", "Save key-value pairs in the browser with no expiration", "Cache CSS files", "Encrypt cookies"], answer: 1, explanation: "localStorage stores data persistently in the user's browser across sessions." }
        ]
    },
    networking: {
        icon: "🌐",
        name: "Networking & Protocols",
        questions: [
            { question: "What does 'DNS' stand for?", options: ["Data Network System", "Domain Name System", "Digital Node Server", "Dynamic Network Security"], answer: 1, explanation: "DNS translates domain names (like google.com) into IP addresses." },
            { question: "What is the primary function of a VPN?", options: ["Boost Wi-Fi signal", "Encrypt traffic and mask your IP address", "Block all ads", "Increase RAM"], answer: 1, explanation: "A Virtual Private Network creates an encrypted tunnel for your internet traffic." },
            { question: "Which port is standard for secure HTTPS traffic?", options: ["Port 21", "Port 80", "Port 443", "Port 22"], answer: 2, explanation: "HTTPS uses Port 443 by default for encrypted web communication." },
            { question: "What does 'IP' in IP Address stand for?", options: ["Internet Protocol", "Internal Process", "Interface Port", "Internet Provider"], answer: 0, explanation: "IP stands for Internet Protocol, governing how data packets are addressed and routed." },
            { question: "Which device forwards data packets between different computer networks?", options: ["Switch", "Hub", "Router", "Repeater"], answer: 2, explanation: "A Router connects multiple networks together and routes traffic between them." },
            { question: "Which port does SSH (Secure Shell) use by default?", options: ["Port 21", "Port 22", "Port 25", "Port 8080"], answer: 1, explanation: "SSH uses TCP Port 22 for secure remote login." },
            { question: "How many bits are in an IPv4 address?", options: ["16 bits", "32 bits", "64 bits", "128 bits"], answer: 1, explanation: "An IPv4 address consists of 32 bits." },
            { question: "What protocol automatically assigns IP addresses to devices on a network?", options: ["DNS", "DHCP", "FTP", "SMTP"], answer: 1, explanation: "DHCP automatically leases IP configurations to clients." },
            { question: "What is 'localhost' IP address in IPv4?", options: ["192.168.0.1", "10.0.0.1", "127.0.0.1", "255.255.255.0"], answer: 2, explanation: "127.0.0.1 is the standard loopback address pointing to your own computer." },
            { question: "Which layer of the OSI model handles routing and IP addressing?", options: ["Physical Layer", "Data Link Layer", "Network Layer", "Transport Layer"], answer: 2, explanation: "Layer 3 (Network Layer) handles logical addressing (IP) and routing." }
        ]
    },
    cloud_db: {
        icon: "☁️",
        name: "Cloud & Databases",
        questions: [
            { question: "What does 'SQL' stand for?", options: ["Structured Query Language", "Simple Question Logic", "Server Quality Level", "System Query Link"], answer: 0, explanation: "SQL is the standard language for managing relational databases." },
            { question: "Which SQL command is used to retrieve data from a database?", options: ["GET", "FETCH", "SELECT", "EXTRACT"], answer: 2, explanation: "The SELECT statement queries and retrieves data from tables." },
            { question: "What is 'Docker' primarily used for?", options: ["Editing videos", "Packaging apps into lightweight containers", "Designing logos", "Scanning viruses"], answer: 1, explanation: "Docker packages software into isolated containers." },
            { question: "Which of the following is a NoSQL document database?", options: ["PostgreSQL", "MySQL", "MongoDB", "SQLite"], answer: 2, explanation: "MongoDB stores data in flexible, JSON-like documents." },
            { question: "What does 'SaaS' stand for in cloud computing?", options: ["Server as a System", "Software as a Service", "Storage and Security", "System as a Solution"], answer: 1, explanation: "Software as a Service delivers cloud-hosted applications over the internet." },
