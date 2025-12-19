function detectFraud(email) {
  if (!email) {
    return { fraud: false, score: 0, level: "LOW" };
  }

  const text = email.toLowerCase();
  let score = 0;

  // 1️⃣ Weighted keywords
  const keywordWeights = {
    urgent: 2,
    free: 2,
    bank: 3,
    money: 3,
    win: 3,
    click: 2,
    offer: 2,
    password: 4,
    verify: 3
  };

  for (let word in keywordWeights) {
    if (text.includes(word)) {
      score += keywordWeights[word];
    }
  }

  // 2️⃣ Regex patterns (strong signals)
  const regexPatterns = [
    /act now/i,
    /limited time/i,
    /verify your account/i,
    /click here/i,
    /free money/i
  ];

  regexPatterns.forEach(pattern => {
    if (pattern.test(email)) {
      score += 3;
    }
  });

  // 3️⃣ Excessive uppercase (scam tactic)
  const upperCaseRatio =
    email.replace(/[^A-Z]/g, "").length / email.length;

  if (upperCaseRatio > 0.3) {
    score += 2;
  }

  // 4️⃣ Suspicious links
  if (email.includes("http://") || email.includes("https://")) {
    score += 2;
  }

  // 5️⃣ Final decision
  let level = "LOW";
  let fraud = false;

  if (score >= 8) {
    level = "HIGH";
    fraud = true;
  } else if (score >= 4) {
    level = "MEDIUM";
    fraud = true;
  }

  return {
    fraud,
    score,
    level
  };
}

module.exports = detectFraud;
