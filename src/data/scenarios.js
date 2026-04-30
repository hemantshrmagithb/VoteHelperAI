export const scenarios = [
  {
    id: 'first-time',
    title: 'First-Time Voter Journey',
    emoji: '🎓',
    description: 'You just turned 18! Walk through your complete voting journey from registration to casting your vote.',
    difficulty: 'Beginner',
    stepCount: 5,
    steps: [
      {
        title: 'Check Your Eligibility',
        content: 'To vote in India, you must be an Indian citizen and at least 18 years old on January 1st of the year the electoral roll is revised. NRIs holding Indian passports are also eligible.',
        question: 'You just turned 18 in March. Can you vote in the upcoming election?',
        options: ['Yes, if I register before the deadline', 'No, I need to wait until next year', 'Only if my parents are registered'],
        correctIndex: 0,
        explanation: 'Correct! Once you turn 18, you are eligible. You need to register by filling Form 6 on the NVSP portal or at your local ERO office.'
      },
      {
        title: 'Register to Vote',
        content: 'Fill out Form 6 (for new voters) on nvsp.in or the Voter Helpline App. You need: passport photos, address proof, age proof, and Aadhaar (optional but helpful).',
        question: 'Which form do you fill to register as a new voter?',
        options: ['Form 6', 'Form 8', 'Form 1'],
        correctIndex: 0,
        explanation: 'Form 6 is for new voter registration. Form 8 is for corrections, and Form 7 is for deletion of a name.'
      },
      {
        title: 'Find Your Polling Station',
        content: 'Use the Voter Helpline App or visit voterportal.eci.gov.in to find your assigned polling station. Your station is based on your registered address.',
        question: 'How can you find your polling station?',
        options: ['Ask any political party', 'Use the Voter Helpline App or ECI portal', 'Go to any nearby school'],
        correctIndex: 1,
        explanation: 'The Voter Helpline App and ECI portal are the official ways to locate your polling station.'
      },
      {
        title: 'Voting Day Preparation',
        content: 'On election day, carry a valid photo ID. Acceptable IDs include: EPIC (Voter ID), Aadhaar, Passport, Driving License, PAN card, and others from the ECI-approved list.',
        question: 'Can you vote using your Aadhaar card as ID?',
        options: ['No, only Voter ID is accepted', 'Yes, Aadhaar is on the approved list', 'Yes, but only with Voter ID too'],
        correctIndex: 1,
        explanation: 'The ECI accepts 12 types of photo ID including Aadhaar. Voter ID (EPIC) is common but not the only option.'
      },
      {
        title: 'Cast Your Vote',
        content: 'At the polling station: show ID → get ink mark on finger → enter booth → press button next to your candidate on EVM → check VVPAT slip → done! The entire process is secret.',
        question: 'After pressing the EVM button, what should you check?',
        options: ['Nothing, just leave', 'The VVPAT paper slip showing your vote', 'Ask the officer to confirm'],
        correctIndex: 1,
        explanation: 'The VVPAT slip displays your vote for 7 seconds. This is your verification that the EVM recorded your vote correctly.'
      }
    ]
  },
  {
    id: 'how-elections-work',
    title: 'How Elections Work in India',
    emoji: '🏛️',
    description: 'Understand the complete election machinery — from ECI to counting day.',
    difficulty: 'Intermediate',
    stepCount: 4,
    steps: [
      {
        title: 'The Election Commission of India',
        content: 'The ECI is an autonomous constitutional body under Article 324. It conducts elections to Parliament, State Legislatures, and offices of President/VP. Led by the Chief Election Commissioner and Election Commissioners.',
        question: 'Which article of the Constitution establishes the ECI?',
        options: ['Article 324', 'Article 370', 'Article 21'],
        correctIndex: 0,
        explanation: 'Article 324 grants the ECI superintendence, direction, and control of all elections in India.'
      },
      {
        title: 'Electoral Process & Phases',
        content: 'Elections can be held in multiple phases for security and logistics. The Model Code of Conduct kicks in once elections are announced. Candidates file nominations, which are scrutinized before the final list is published.',
        question: 'When does the Model Code of Conduct come into effect?',
        options: ['On voting day', 'When elections are announced', 'One month before voting'],
        correctIndex: 1,
        explanation: 'The MCC applies from the date elections are announced until results are declared, governing candidate and party behavior.'
      },
      {
        title: 'EVM & VVPAT Technology',
        content: 'India uses EVMs with two units: Ballot Unit (voter presses button) and Control Unit (stores votes). VVPAT provides a paper trail. EVMs are standalone — no Wi-Fi, Bluetooth, or internet connectivity.',
        question: 'Can EVMs connect to the internet?',
        options: ['Yes, for real-time counting', 'No, they are standalone devices', 'Only during counting'],
        correctIndex: 1,
        explanation: 'EVMs are completely standalone with no connectivity. They run on batteries and use a one-time programmable chip.'
      },
      {
        title: 'Counting & Results',
        content: 'Counting happens on a designated day. EVM results are tallied in counting centers under CCTV. VVPAT slips from 5 random booths per constituency are cross-verified. Results are uploaded to the ECI portal in real-time.',
        question: 'How many VVPAT machines are verified per constituency?',
        options: ['All of them', '5 randomly selected', 'Only if there is a dispute'],
        correctIndex: 1,
        explanation: 'The Supreme Court mandated verification of VVPAT paper slips from 5 randomly selected EVMs per constituency.'
      }
    ]
  },
  {
    id: 'state-local',
    title: 'State & Local Elections',
    emoji: '🏘️',
    description: 'Explore panchayat, municipal, and state assembly elections — the government closest to you.',
    difficulty: 'Advanced',
    stepCount: 3,
    steps: [
      {
        title: 'Panchayati Raj & Local Bodies',
        content: 'The 73rd and 74th Constitutional Amendments established three-tier local governance: Gram Panchayat (village), Block/Taluk Panchayat, and Zilla Parishad (district). Urban areas have Municipal Corporations/Councils.',
        question: 'Which amendment established the Panchayati Raj system?',
        options: ['73rd Amendment', '42nd Amendment', '61st Amendment'],
        correctIndex: 0,
        explanation: '73rd Amendment (1992) established the constitutional basis for Panchayati Raj institutions for rural governance.'
      },
      {
        title: 'State Assembly Elections',
        content: 'State Legislative Assemblies (Vidhan Sabha) have 5-year terms. MLAs represent constituencies. The party/coalition with majority forms the state government. Some states also have an upper house (Legislative Council).',
        question: 'What is the term of a State Legislative Assembly?',
        options: ['4 years', '5 years', '6 years'],
        correctIndex: 1,
        explanation: 'The normal term is 5 years unless dissolved earlier. The Governor can dissolve the assembly on the advice of the Chief Minister.'
      },
      {
        title: 'Reservation & Representation',
        content: 'Local body elections have mandatory reservations: 1/3 seats for women, reserved seats for SC/ST based on population. OBC reservations vary by state. These ensure inclusive representation at all governance levels.',
        question: 'What is the minimum women\'s reservation in local body elections?',
        options: ['25%', '33% (one-third)', '50%'],
        correctIndex: 1,
        explanation: 'The Constitution mandates at least one-third reservation for women in Panchayats and Municipalities. Some states have increased this to 50%.'
      }
    ]
  }
];
