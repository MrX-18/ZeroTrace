document.addEventListener('DOMContentLoaded', () => {
    // --- Chatbot Logic (Pre-coded Only) ---
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const closeChatbotBtn = document.getElementById('close-chatbot');
    const chatLog = document.getElementById('chat-log');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send-btn');

    if (!chatbotToggle) return; // Exit if chatbot elements not found

    function renderSimpleMarkdown(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>')
            .replace(/\n/g, '<br>');
    }

    function addMessage(text, sender = 'bot') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message w-fit max-w-[80%] rounded-xl p-3 text-sm ${sender === 'user' ? 'user-message self-end' : 'bot-message self-start'}`;
        messageDiv.innerHTML = (sender === 'bot') ? renderSimpleMarkdown(text) : text;
        chatLog.appendChild(messageDiv);
        chatLog.scrollTop = chatLog.scrollHeight;
    }
    
    function addTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.className = 'chat-message bot-message self-start rounded-xl p-3 text-sm';
        typingDiv.innerHTML = `<div class="flex items-center gap-1.5"><span class="typing-dot"></span><span class="typing-dot" style="animation-delay: 0.2s;"></span><span class="typing-dot" style="animation-delay: 0.4s;"></span></div>`;
        chatLog.appendChild(typingDiv);
        chatLog.scrollTop = chatLog.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }

    const style = document.createElement('style');
    style.textContent = `@keyframes typing-bounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-4px); } } .typing-dot { width: 6px; height: 6px; background-color: #39ff14; border-radius: 50%; display: inline-block; animation: typing-bounce 1.2s infinite ease-in-out; }`;
    document.head.appendChild(style);


    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.toggle('hidden');
        if (!chatbotWindow.classList.contains('hidden') && chatLog.children.length === 0) {
            setTimeout(() => {
                addMessage("Greetings. I am the ZeroTrace Assistant. How may I be of service?");
            }, 300);
        }
    });
    closeChatbotBtn.addEventListener('click', () => chatbotWindow.classList.add('hidden'));

    chatInput.addEventListener('input', () => {
        chatSendBtn.disabled = chatInput.value.trim() === '';
    });

    const getPrecodedResponse = (userInput) => {
        const lowerInput = userInput.toLowerCase();

        const rules = [
             // --- Getting Started & Core Concepts ---
            { keywords: ['start', 'begin', 'get started', 'how do i use', 'first step', 'how to'], response: "To get started with ZeroTrace, follow these steps:\n1. Click on **'Source Code'** to go to our GitHub and download the correct deletion tool for your operating system.\n2. Run the tool on your device to securely wipe your data. This will generate a unique `.json` confirmation file.\n3. Return here and use the **'Upload'** option to submit that `.json` file.\n4. Once verified, you'll be able to download a PDF certificate as proof of deletion." },
            { keywords: ['what is zerotrace', 'purpose', 'explain', 'what does this do', 'software do'], response: "ZeroTrace is a secure platform designed to provide cryptographic proof of permanent data deletion. It allows users and organizations to verify that sensitive data has been irretrievably wiped, ensuring true data finality." },
            { keywords: ['why use', 'benefit', 'advantage'], response: "The main benefit of ZeroTrace is **confidence and proof**. It gives you a verifiable, tamper-proof certificate that your data has been permanently deleted, which is crucial for legal, compliance (like GDPR or CCPA), and personal peace of mind." },

            // --- Source Code & Tools ---
            { keywords: ['source code', 'github', 'download tool', 'get the tool'], response: "You can access the open-source deletion tools via the **'Source Code'** option on the main interface. This will direct you to our official GitHub repository for download." },
            { keywords: ['platform', 'supported', 'windows', 'linux', 'android'], response: "Our deletion tools are cross-platform. We provide versions for **Windows, Linux, and Android**. You can find the specific tool for your OS in our GitHub repository." },
            { keywords: ['open source', 'open-source'], response: "Yes, our deletion tools are fully open-source. This ensures transparency and allows anyone to audit the code to verify its security and effectiveness." },
            
            // --- .json File ---
            { keywords: ['.json', 'json file', 'confirmation file'], response: "The `.json` file is a cryptographic confirmation that **does not** contain your original data. Instead, it holds secure metadata (like timestamps and hash values) that proves the deletion was executed. You upload this specific file to generate your certificate." },
            { keywords: ['what is inside', 'content of', 'json contain'], response: "The `.json` file contains only cryptographic metadata: a hash of the wiped data's signature, the timestamp of the deletion, and other relevant details. It **never** contains any part of the original data itself, ensuring your privacy." },

            // --- Upload & Verification ---
            { keywords: ['how to upload', 'upload process'], response: "To upload your file, click the **'Upload'** button on the main screen. On the upload page, you can either drag and drop your `.json` file into the designated area or click to browse and select it from your device. Remember, only `.json` files are accepted." },
            { keywords: ['after upload', 'what happens next'], response: "After you upload a valid `.json` file, you will be taken to the download page. From there, you can generate and download your **PDF certificate** containing the proof from the JSON file." },
            { keywords: ['how to verify', 'verification process', 'verification code'], response: "The **'Verification'** page is for confirming a past deletion. Every certificate we issue should contain a unique code or hash. You can enter this code on the 'Verification' page to download a receipt confirming its validity." },
            { keywords: ['valid', 'invalid', 'expired'], response: "On the verification page, a status can be:\n* **Valid:** The certificate is authentic and the deletion proof is intact.\n* **Invalid:** The code does not match any record in our system, or the proof has been tampered with.\n* **Expired:** Some compliance standards may require certificates to expire after a certain period. (This is a configurable feature)." },

            // --- Certificates & Receipts ---
            { keywords: ['pdf', 'certificate', 'receipt', 'difference'], response: "We provide a **PDF certificate** which is a human-readable document, formatted for legal, compliance, and auditing purposes, generated from your uploaded JSON data. The verification receipt is a simpler PDF confirming the validity of a code." },
            { keywords: ['legal', 'court', 'compliance', 'gdpr'], response: "The PDF certificate is designed to serve as legally admissible evidence for compliance with regulations like GDPR, CCPA, and HIPAA. It provides a clear, verifiable audit trail of data destruction." },

            // --- Security & Technical ---
            { keywords: ['secure', 'safe', 'privacy', 'my data', 'trust'], response: "Your security is paramount. ZeroTrace **never** processes or sees your original data. We only handle the cryptographic proof file (`.json`), which is validated to generate your certificate. The entire process is designed for zero-knowledge proof." },
            { keywords: ['crypto', 'hash', 'algorithm'], response: "Cryptography is the core of our system. We use strong **hash algorithms** (like SHA-256) to create a unique and verifiable 'fingerprint' of the deletion event. This confirms the wipe was successful without ever needing access to the original data." },
            
            // --- Troubleshooting ---
            { keywords: ['help', 'wrong file', 'error', 'fail', 'issue', 'problem'], response: "If you are encountering issues, please ensure you are uploading the correct `.json` file generated by our tool. Common problems include:\n1. Uploading the wrong file type.\n2. The `.json` file being incomplete, corrupted, or badly formatted.\nIf issues persist, please try running the deletion tool again to generate a new, clean `.json` file." },
            { keywords: ['lost my code', 'lost verification'], response: "If you lose your verification code, you will need to re-upload the original `.json` file to generate a new certificate and code. For security reasons, we cannot recover lost verification codes directly." },

            // --- Miscellaneous & Greetings ---
            { keywords: ['theme', 'alien', 'design'], response: "The cosmic 'Alien X' theme represents the core philosophy of ZeroTrace: true deletion leaves no trace, like a particle vanishing into the void. The design emphasizes security, the unknown, and the vastness of digital space." },
            { keywords: ['thank'], response: "You are most welcome. Is there anything else I can assist you with regarding ZeroTrace?" },
            { keywords: ['hello', 'hi', 'hey', 'greetings'], response: "Greetings. I am the ZeroTrace Assistant. How may I be of service?" }
        ];

        for (const rule of rules) {
            if (rule.keywords.some(keyword => lowerInput.includes(keyword))) {
                return rule.response;
            }
        }
        
        // Fallback response if no keywords match
        return "My function is to assist with the ZeroTrace platform. I can answer questions about how to get started, the upload and verification process, security, or our open-source tools. How can I help you with ZeroTrace?";
    };

    const handleUserMessage = () => {
        const message = chatInput.value.trim();
        if (!message) return;

        addMessage(message, 'user');
        chatInput.value = '';
        chatSendBtn.disabled = true;
        chatInput.disabled = true;

        addTypingIndicator();

        // Get the pre-coded response
        const botResponse = getPrecodedResponse(message);

        // Simulate thinking and then respond
        setTimeout(() => {
            removeTypingIndicator();
            addMessage(botResponse, 'bot');
            chatInput.disabled = false;
            chatSendBtn.disabled = true; // Keep send disabled until user types again
            chatInput.focus();
        }, 1000);
    };

    chatSendBtn.addEventListener('click', handleUserMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleUserMessage();
        }
    });
});