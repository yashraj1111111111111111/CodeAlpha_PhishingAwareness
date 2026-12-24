export const EMAIL_RED_FLAGS = {
  sender: {
    title: "Spoofed Lookalike Sender Domain",
    detail:
      "The display name says 'IT Security Support', but the domain is 'micros0ft-verify-help.com' (using a zero instead of 'o' and an unrelated domain)."
  },
  urgency: {
    title: "Artificial Urgency & Fear",
    detail:
      "Threats like 'Account Suspension in 2 Hours' pressure victims into acting quickly without verifying through official IT channels."
  },
  greeting: {
    title: "Generic Greeting",
    detail:
      "Legitimate internal IT notices usually address you by name, whereas mass phishing campaigns rely on generic greetings like 'Dear Valued User'."
  },
  link: {
    title: "Deceptive Subdomain Link",
    detail:
      "The link starts with 'login-microsoft-secure', which is only a subdomain of 'example-verify.net'—not an official Microsoft domain."
  },
  attachment: {
    title: "Suspicious HTML Attachment",
    detail:
      "Attackers attach '.html' files to bypass email link scanners and render a fake login form directly in your browser."
  }
};

export const URL_DRILLS = [
  {
    url: "https://paypal.com.account-security-check.info/login",
    isPhishing: true,
    explanation: "Phishing: the real registered domain is 'account-security-check.info', not 'paypal.com'."
  },
  {
    url: "https://github.com/settings/security",
    isPhishing: false,
    explanation: "Legitimate: the domain right before the first '/' is 'github.com' over HTTPS."
  },
  {
    url: "https://www.arnazon-support.com/orders",
    isPhishing: true,
    explanation: "Phishing (Typosquatting): 'rn' is used to mimic 'm' in 'amazon'."
  }
];

export const QUIZ_QUESTIONS = [
  {
    question: "You receive an email from 'support@paypa1-alerts.com' warning your account will be closed in 1 hour unless you log in via the attached link. What is the safest action?",
    options: [
      "Click the link to check if your account is really locked",
      "Ignore the link, open a new browser tab, and visit paypal.com directly via your bookmark",
      "Reply to the email asking if it is legitimate",
      "Forward the email to your personal email to check later"
    ],
    correctIndex: 1,
    explanation: "Never click links in urgent account-warning emails. Always navigate directly to the official site using a known bookmark or typed URL."
  },
  {
    question: "In the URL 'https://login.microsoftonline.com.verify-user-session.net/auth', which domain actually owns the website?",
    options: [
      "microsoftonline.com",
      "login.microsoftonline.com",
      "verify-user-session.net",
      "auth"
    ],
    correctIndex: 2,
    explanation: "The registered domain is always the part immediately preceding the first single '/'. Here, 'login.microsoftonline.com' is only a subdomain."
  },
  {
    question: "Does seeing a padlock icon (HTTPS) in the browser address bar guarantee a website is legitimate and safe?",
    options: [
      "Yes, only verified companies can get HTTPS certificates",
      "No, HTTPS only means the connection is encrypted—phishing sites also use free HTTPS certificates",
      "Yes, HTTPS prevents password theft on any site",
      "Only if the URL is longer than 30 characters"
    ],
    correctIndex: 1,
    explanation: "Attackers routinely obtain free TLS/HTTPS certificates for phishing domains. Always check the domain name itself, not just the padlock."
  },
  {
    question: "Your manager texts you from an unknown number asking you to urgently buy $500 in gift cards for a client and send the codes. Which attack is this?",
    options: [
      "SQL Injection",
      "Business Email / Executive Impersonation (Smishing)",
      "ARP Spoofing",
      "Port Scanning"
    ],
    correctIndex: 1,
    explanation: "Impersonating an executive with an urgent, unusual financial request (especially gift cards or wire transfers) is a classic social engineering/BEC tactic."
  },
  {
    question: "You receive 12 unexpected MFA push notifications on your phone at 2:00 AM. What should you do?",
    options: [
      "Approve one so the notifications stop",
      "Deny the requests, do not approve, and change your password immediately",
      "Turn off your phone and ignore it",
      "Share the 6-digit code with IT support over SMS"
    ],
    correctIndex: 1,
    explanation: "This is MFA Fatigue (Prompt Bombing). An attacker already has your password and is trying to trick you into approving access. Deny and reset your password."
  },
  {
    question: "Why do password managers help protect against phishing websites?",
    options: [
      "They automatically block all emails from unknown senders",
      "They refuse to autofill your saved password on a lookalike domain that does not match the real site",
      "They disable JavaScript on every website",
      "They replace the need for HTTPS"
    ],
    correctIndex: 1,
    explanation: "Password managers bind credentials to exact domain names, so they won't autofill on 'micros0ft.com' or 'paypa1.com'."
  },
  {
    question: "What is 'Pretexting' in social engineering?",
    options: [
      "Sending a compressed ZIP file to test antivirus",
      "Creating a fabricated story or role (e.g., an external auditor) to trick someone into sharing information",
      "Encrypting a hard drive for ransom",
      "Sniffing unencrypted Wi-Fi packets"
    ],
    correctIndex: 1,
    explanation: "Pretexting relies on a believable cover story and false authority to persuade targets to disclose data or bypass procedures."
  },
  {
    question: "An email contains an attachment named 'Invoice_2026.html'. Why is an HTML attachment risky?",
    options: [
      "HTML files can open a local fake login page in your browser to harvest credentials",
      "HTML files automatically format your hard drive",
      "HTML files are always larger than 100 MB",
      "HTML files cannot be opened in a browser"
    ],
    correctIndex: 0,
    explanation: "Attackers use HTML attachments to host credential-harvesting forms locally, bypassing URL reputation filters."
  },
  {
    question: "Which Multi-Factor Authentication (MFA) method is the most resistant to real-time phishing proxies?",
    options: [
      "SMS text message codes",
      "Security questions (e.g., mother's maiden name)",
      "FIDO2 / WebAuthn Hardware Keys or Passkeys",
      "Email-based 4-digit PINs"
    ],
    correctIndex: 2,
    explanation: "FIDO2/Passkeys cryptographically bind authentication to the exact legitimate origin domain, making them phishing-resistant."
  },
  {
    question: "You accidentally clicked a phishing link and entered your password on a fake page. What is the FIRST thing you should do?",
    options: [
      "Clear your browser history and hope nothing happens",
      "Change that password immediately (and anywhere else it was reused) and notify IT/Security",
      "Unplug your monitor",
      "Delete the phishing email and say nothing"
    ],
    correctIndex: 1,
    explanation: "Rapidly rotating the compromised password, revoking active sessions, and alerting security limits the window an attacker has to abuse your account."
  }
];
