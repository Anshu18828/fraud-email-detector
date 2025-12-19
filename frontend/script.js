async function checkEmail() {
  const email = document.getElementById("emailText").value;
  const resultDiv = document.getElementById("result");

  if (!email.trim()) {
    resultDiv.innerHTML = "❗ Please enter email content";
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/check", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email })
    });

    const data = await response.json();

    // 🔴 THIS IS THE PART WE WERE DISCUSSING
    if (data.fraud) {
      const confidence = Math.round(data.confidence * 100);

      resultDiv.innerHTML = `
        ⚠️ <b style="color:red;">Fraud Detected</b><br>
        Risk Level: <b>HIGH</b><br>
        Confidence: <b>${confidence}%</b>
      `;
    } else {
      const confidence = Math.round(data.confidence * 100);

      resultDiv.innerHTML = `
        ✅ <b style="color:green;">Email Looks Safe</b><br>
        Risk Level: <b>LOW</b><br>
        Confidence: <b>${confidence}%</b>
      `;
    }

  } catch (error) {
    resultDiv.innerHTML = "❌ Error connecting to server";
  }
}
