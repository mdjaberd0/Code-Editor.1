// js/jdoodle-api.js
const clientId = "YOUR_CLIENT_ID"; // Replace with your JDoodle key
const clientSecret = "YOUR_CLIENT_SECRET"; // Replace with your JDoodle secret

async function runCode(code, language) {
  const requestData = {
    script: code,
    language: language,
    versionIndex: "4",
    clientId: clientId,
    clientSecret: clientSecret
  };
  
  try {
    const response = await fetch("https://api.jdoodle.com/v1/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestData)
    });
    const data = await response.json();
    return data.output || data.error || "No output";
  } catch (error) {
    return "Failed to connect to the code execution service.";
  }
}