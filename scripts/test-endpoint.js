const ENDPOINT = process.env.VITE_ZAPIER_WEBHOOK_URL || "https://hooks.zapier.com/hooks/catch/27707787/4oqgo00/";

const payload = {
  name: "Diagnostic Node Fetch",
  phone: "07987654321",
  postcode: "FY3 9AB",
  serviceNeeded: "Radiator Leak Check",
  urgent: true,
  message: "Diagnosing connection using Zapier payload format.",
  pageUrl: "http://localhost:5173/test",
  utm_source: "test_source",
  utm_medium: "test_medium",
  utm_campaign: "test_campaign",
  userAgent: "Mozilla/5.0 NodeTestGlobalFetch",
  website: "" // Honeypot blank
};

async function runTest() {
  console.log("Sending JSON POST to endpoint:", ENDPOINT);
  
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload),
      redirect: "follow"
    });

    console.log("Response Status:", response.status);
    console.log("Response OK:", response.ok);
    console.log("Response URL:", response.url);
    
    const text = await response.text();
    console.log("Raw Response Body:\n", text);

    try {
      const json = JSON.parse(text);
      console.log("Parsed JSON response:\n", JSON.stringify(json, null, 2));
    } catch (e) {
      console.log("Response body is not JSON.");
    }
  } catch (err) {
    console.error("Test failed with error:", err);
  }
}

runTest();
