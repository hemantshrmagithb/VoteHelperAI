export const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman & Nicobar Islands", "Chandigarh",
  "Delhi", "Jammu & Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];

export const getPersonalizedGuide = ({ age, state, isRegistered, isFirstTime }) => {
  const guide = { title: '', checklist: [], tips: [] };

  if (age && parseInt(age) < 18) {
    guide.title = "You're Not Yet Eligible to Vote";
    guide.checklist = [
      "You must be at least 18 years old to vote in India.",
      "Start learning about the election process in the meantime!",
    ];
    return guide;
  }

  guide.title = `Your Personalized Voting Guide${state ? ` — ${state}` : ''}`;

  if (isRegistered === 'no') {
    guide.checklist.push(
      "📋 Register via Form 6 on nvsp.in",
      "📸 Keep 2 passport-size photos ready",
      "🏠 Proof of address (Aadhaar, utility bill, bank statement)",
      "🎂 Proof of age (birth certificate, Aadhaar)",
      "📱 Visit nearest ERO office or apply online"
    );
  } else {
    guide.checklist.push(
      "✅ Verify details on voterportal.eci.gov.in",
      "🔍 Check your name in the electoral roll",
      "📍 Confirm your assigned polling station"
    );
  }

  if (isFirstTime === 'yes') {
    guide.checklist.push(
      "🆔 Carry valid photo ID (Voter ID, Aadhaar, Passport, DL)",
      "🏛️ Locate polling station via Voter Helpline App",
      "⏰ Voting hours: 7:00 AM to 6:00 PM",
      "✋ Left index finger will be marked with indelible ink",
      "🗳️ Press button next to your candidate on the EVM"
    );
    guide.tips.push(
      "Arrive early to avoid queues.",
      "Don't carry your phone inside the booth.",
      "Check VVPAT slip to verify your vote."
    );
  }

  guide.tips.push(
    "Download 'Voter Helpline' app by ECI.",
    "Report malpractice via cVIGIL app.",
    "Your vote is completely secret."
  );

  return guide;
};

export const checkVoterStatus = (name, state) => {
  if (!name || !state) return null;
  const hash = name.length + state.length;
  const isRegistered = hash % 3 !== 0;
  return {
    found: isRegistered,
    name, state,
    constituency: isRegistered ? `${state} - Constituency ${(hash % 12) + 1}` : null,
    pollingStation: isRegistered ? `Station #${(hash % 200) + 1}` : null,
    message: isRegistered
      ? "✅ Your name was found in the electoral roll! (Simulated)"
      : "❌ Name not found. Please check spelling or register at nvsp.in (Simulated)",
  };
};
