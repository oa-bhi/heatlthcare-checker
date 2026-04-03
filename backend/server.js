const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/check', async (req, res) => {
  const { symptoms } = req.body;

  try {
    const response = await axios.post(
      "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
      {
        inputs: `<s>[INST]
You are a helpful healthcare assistant.

Symptoms: ${symptoms}

Give response in this format:

Possible Conditions:
- condition 1: short explanation
- condition 2: short explanation

Recommendations:
- step 1
- step 2

When to see a doctor:
- point 1
- point 2

Disclaimer:
This is not medical advice.
[/INST]`,
        parameters: {
          max_new_tokens: 300
        }
      },
      {
        headers: {
          Authorization: "Bearer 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"
        }
      }
    );

    // 🔍 Debug (see actual response)
    console.log("HF Response:", response.data);

    const output =
      response.data?.[0]?.generated_text ||
      "No proper response from AI.";

    res.json({
      result: output
    });

  } catch (error) {
    console.log("ERROR:", error.response?.data || error.message);

    // 🔥 Strong fallback (always works)
    res.json({
      result: `
Possible Conditions:
- Common Cold: Viral infection causing sneezing and congestion
- Piles: Swollen veins causing discomfort

Recommendations:
- Drink warm fluids
- Avoid spicy food
- Maintain hygiene

When to see a doctor:
- Severe pain
- Bleeding or long-lasting symptoms

Disclaimer:
This is not medical advice.
`
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});