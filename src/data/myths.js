export const myths = [
  {
    id: 1,
    claim: "EVMs can be hacked or tampered with remotely.",
    category: "EVM & Technology",
    riskLevel: "high",
    fact: "EVMs are standalone machines with no Internet, Wi-Fi, or Bluetooth. They cannot be remotely accessed.",
    didYouKnow: "EVMs are manufactured by only two government companies — BEL and ECIL — under strict security protocols.",
    source: "ECI, Supreme Court (2013)"
  },
  {
    id: 2,
    claim: "NOTA votes can cancel the election if they win majority.",
    category: "Voting Rules",
    riskLevel: "medium",
    fact: "NOTA is a protest option. The candidate with the most votes still wins, regardless of NOTA count.",
    didYouKnow: "NOTA was introduced in 2013 following a Supreme Court directive to provide voters a 'none of the above' choice.",
    source: "Election Commission of India"
  },
  {
    id: 3,
    claim: "You need your Voter ID card to vote. No card = no vote.",
    category: "Voter ID",
    riskLevel: "high",
    fact: "While the Voter ID is standard, the ECI accepts 12 alternative photo IDs including Aadhaar and Passport.",
    didYouKnow: "You must be registered in the electoral roll to vote, even if you have a physical Voter ID card.",
    source: "ECI official list of approved IDs"
  },
  {
    id: 4,
    claim: "Your vote is not secret — the government can track who you voted for.",
    category: "Privacy & Security",
    riskLevel: "high",
    fact: "The voting process is designed to ensure complete secrecy. EVMs do not store voter identity links.",
    didYouKnow: "Voters are prohibited from taking photos or videos inside the voting compartment to maintain secrecy.",
    source: "Constitution of India, Article 19"
  },
  {
    id: 5,
    claim: "NRIs cannot vote in Indian elections.",
    category: "Voter Eligibility",
    riskLevel: "medium",
    fact: "NRIs can vote but must be physically present at their polling station in India as per current laws.",
    didYouKnow: "NRIs must register using Form 6A to have their names included in the electoral roll.",
    source: "Representation of the People Act"
  },
  {
    id: 6,
    claim: "Voting is compulsory — you can be fined for not voting.",
    category: "Voting Rules",
    riskLevel: "low",
    fact: "Voting is a right and a civic duty in India, but it is not compulsory by law. No one can be fined or punished for not voting.",
    didYouKnow: "The Law Commission has discussed compulsory voting in the past, but it was rejected to maintain the freedom of choice.",
    source: "Constitution of India"
  },
  {
    id: 7,
    claim: "Booth capturing still happens frequently.",
    category: "Election Security",
    riskLevel: "low",
    fact: "Booth capturing has been virtually eliminated through the use of EVMs, CCTV, and central security forces.",
    didYouKnow: "If any booth capturing is attempted, the ECI can immediately declare the poll void and order a re-poll.",
    source: "ECI Security Guidelines"
  },
  {
    id: 8,
    claim: "Election results can be manipulated during counting.",
    category: "Election Security",
    riskLevel: "high",
    fact: "Counting is done in the presence of candidates' agents and observers. VVPAT slips are also cross-verified.",
    didYouKnow: "Counting starts with postal ballots, followed by EVM votes, and finally the VVPAT slip matching.",
    source: "ECI Counting Protocols"
  },
  {
    id: 9,
    claim: "Social media posts showing violations are always real.",
    category: "Misinformation",
    riskLevel: "high",
    fact: "Many social media posts use old or manipulated videos from other countries or events to spread misinformation.",
    didYouKnow: "The ECI has a dedicated Social Media Cell to monitor and flag fake news during election periods.",
    source: "ECI Media Guidelines"
  },
  {
    id: 10,
    claim: "Paid political ads on social media are illegal.",
    category: "Campaign Rules",
    riskLevel: "low",
    fact: "Political ads are legal but must be pre-certified by the Media Certification and Monitoring Committee (MCMC).",
    didYouKnow: "Social media platforms like Meta and Google are required to maintain an 'Ad Library' for transparency.",
    source: "ECI MCMC Guidelines"
  },
  {
    id: 11,
    claim: "Only people above 21 can vote in India.",
    category: "Voter Eligibility",
    riskLevel: "medium",
    fact: "The minimum age for voting in India was reduced from 21 to 18 in 1989.",
    didYouKnow: "The 61st Amendment Act of 1988 changed the voting age to ensure younger citizens participate in democracy.",
    source: "61st Amendment Act"
  },
  {
    id: 12,
    claim: "Independent candidates have no chance of winning.",
    category: "Candidates",
    riskLevel: "low",
    fact: "Independent candidates do win elections in India and often play a crucial role in state assembly formations.",
    didYouKnow: "In the first general election in 1951, 37 independent candidates were elected to the Lok Sabha.",
    source: "ECI Historical Data"
  },
  {
    id: 13,
    claim: "The indelible ink can be easily removed.",
    category: "Misinformation",
    riskLevel: "low",
    fact: "Indelible ink contains silver nitrate, which reacts with skin to leave a mark that lasts for weeks.",
    didYouKnow: "India exports indelible ink to more than 25 countries for their own election processes.",
    source: "Mysore Paints and Varnish Ltd."
  },
  {
    id: 14,
    claim: "WhatsApp forwards about election info are reliable.",
    category: "Misinformation",
    riskLevel: "high",
    fact: "WhatsApp is a major source of unverified election info. Always check the official ECI website.",
    didYouKnow: "ECI has launched the 'Myth vs Reality' register on its website to counter popular WhatsApp fakes.",
    source: "ECI Anti-Fake News Initiative"
  }
];

export const mythCategories = [
  "All",
  "EVM & Technology",
  "Voting Rules",
  "Voter ID",
  "Privacy & Security",
  "Voter Eligibility",
  "Election Security",
  "Misinformation",
  "Campaign Rules",
  "Candidates"
];
