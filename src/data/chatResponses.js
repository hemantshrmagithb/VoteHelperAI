const responses = [
  {
    keywords: ['register', 'registration', 'how to register', 'sign up', 'enroll'],
    answer: `**How to Register to Vote:**\n\n1. Visit **nvsp.in** or download the **Voter Helpline App**\n2. Fill **Form 6** (for new registration)\n3. Documents needed:\n   • 2 passport-size photos\n   • Age proof (Aadhaar, birth certificate)\n   • Address proof (utility bill, bank statement)\n4. Submit online or visit your nearest **ERO office**\n5. Track your application status on the portal\n\n📱 You can also dial **1950** (toll-free) for voter helpline.`
  },
  {
    keywords: ['nota', 'none of the above'],
    answer: `**About NOTA (None of the Above):**\n\nNOTA is the last option on the EVM, introduced by the Supreme Court in 2013.\n\n• It allows you to reject all candidates\n• NOTA is a **protest option**, not a candidate\n• Even if NOTA gets the most votes, the candidate with the highest votes **still wins**\n• It does NOT lead to re-election\n• Your identity remains secret when choosing NOTA\n\n🏛️ The NOTA symbol is a ballot paper with a cross mark.`
  },
  {
    keywords: ['id', 'identity', 'document', 'voter id', 'epic', 'aadhaar', 'ids'],
    answer: `**Valid IDs for Voting:**\n\nThe ECI accepts 12 types of photo IDs:\n\n1. EPIC (Voter ID Card)\n2. Aadhaar Card\n3. Passport\n4. Driving License\n5. PAN Card\n6. Smart Card issued by RGI\n7. MNREGA Job Card\n8. Bank/Post Office Passbook with photo\n9. Health Insurance Smart Card\n10. Pension document with photo\n11. Service ID (govt employees)\n12. MP/MLA/MLC identity card\n\n📌 You need just ONE of these to vote.`
  },
  {
    keywords: ['evm', 'electronic voting machine', 'machine', 'vvpat'],
    answer: `**How the EVM Works:**\n\n📟 The EVM has two units:\n• **Ballot Unit** — Where you press the button next to your candidate\n• **Control Unit** — Stores the votes securely\n\n🔒 Key facts:\n• EVMs have NO internet, Wi-Fi, or Bluetooth\n• They use a one-time programmable chip\n• Each EVM can record up to 2,000 votes\n• Runs on battery (no electricity needed)\n\n📜 **VVPAT** — After you press the button, a paper slip shows your vote for 7 seconds, then drops into a sealed box. This provides a verifiable paper trail.`
  },
  {
    keywords: ['who runs', 'election commission', 'eci', 'conduct'],
    answer: `**Election Commission of India (ECI):**\n\n🏛️ The ECI is an **autonomous constitutional body** established under **Article 324**.\n\n• Headed by the **Chief Election Commissioner (CEC)**\n• Assisted by two Election Commissioners\n• Conducts elections to Lok Sabha, Rajya Sabha, State Assemblies, and President/VP\n• Enforces the **Model Code of Conduct**\n• Has the power to postpone, cancel, or order re-polls\n• Operates the SVEEP program (voter awareness)\n\n📞 ECI Helpline: **1950**\n🌐 Website: eci.gov.in`
  },
  {
    keywords: ['nri', 'overseas', 'abroad', 'foreign'],
    answer: `**NRI Voting Rights:**\n\n🌏 Yes, NRIs CAN vote in Indian elections!\n\n• Enabled by the **Representation of the People (Amendment) Act, 2010**\n• Must register in the constituency of their Indian passport address\n• Currently, NRIs must be **physically present** at the polling station\n• Use **Form 6A** for NRI voter registration\n• The government is working on postal/e-voting options for NRIs\n\n📌 Register at: nvsp.in using Form 6A`
  },
  {
    keywords: ['age', 'eligible', 'eligibility', 'how old', 'minimum age'],
    answer: `**Voter Eligibility:**\n\n• Minimum age: **18 years** (as of Jan 1 of the year of electoral roll revision)\n• Must be an **Indian citizen**\n• Must be registered in the electoral roll\n• Must not be disqualified under any law\n\n📅 The 61st Amendment (1989) reduced the voting age from 21 to 18.\n\n🚫 You CANNOT vote if:\n• You are of unsound mind (as declared by a court)\n• You are disqualified for corrupt practices or electoral offenses`
  },
  {
    keywords: ['booth', 'polling station', 'where to vote', 'location'],
    answer: `**Finding Your Polling Station:**\n\n📍 You can find your polling station through:\n\n1. **Voter Helpline App** (available on Android/iOS)\n2. **voterportal.eci.gov.in**\n3. **SMS**: Send EPIC<space>EPIC_NUMBER to 1950\n4. Visit your local ERO/BLO office\n\n⏰ **Voting hours**: Typically 7:00 AM to 6:00 PM\n\n💡 Tip: Check a few days before election day, as stations may change due to logistics.`
  },
  {
    keywords: ['secret', 'privacy', 'track', 'anonymous', 'who i voted'],
    answer: `**Vote Secrecy:**\n\n🔐 Your vote is **completely secret** and constitutionally protected.\n\n• No one — not election officials, government, or political parties — can know who you voted for\n• The EVM does NOT store any link between voter identity and vote choice\n• VVPAT slips are sealed and only opened for verification counting\n• Violating vote secrecy is a punishable offense\n• Article 19 of the Constitution guarantees this right\n\n✋ Nobody can legally force you to reveal your vote.`
  },
  {
    keywords: ['complaint', 'report', 'malpractice', 'cvigil', 'corrupt'],
    answer: `**Reporting Election Violations:**\n\n📱 Use the **cVIGIL App** to report:\n• Distribution of money/gifts\n• Intimidation or booth capturing\n• Misuse of government vehicles\n• Violation of Model Code of Conduct\n\n📞 You can also:\n• Call **1950** (ECI helpline)\n• File a complaint on eci.gov.in\n• Contact your District Election Officer\n\n⚡ cVIGIL complaints are acted upon within **100 minutes**!`
  }
];

export const getChatResponse = (message) => {
  const lower = message.toLowerCase();
  
  for (const entry of responses) {
    if (entry.keywords.some(kw => lower.includes(kw))) {
      return entry.answer;
    }
  }

  if (lower.includes('hello') || lower.includes('hi') || lower.includes('namaste')) {
    return "Namaste! 🙏 How can I help you with election-related information today?";
  }

  if (lower.includes('thank')) {
    return "You're welcome! 🙏 Remember — every vote counts. Feel free to ask anything else about Indian elections!";
  }

  return "I can help you with information about:\n• **Voter registration** process\n• **Election rules** and procedures\n• **EVM/VVPAT** technology\n• **Voter eligibility** requirements\n• **Myth busting** election claims\n\nTry asking something like *'How do I register to vote?'* or *'What is NOTA?'*";
};

export const quickReplies = [
  "How do I register to vote?",
  "What is NOTA?",
  "What IDs can I use to vote?",
  "How does the EVM work?",
  "Who runs elections in India?",
  "Can NRIs vote?"
];
