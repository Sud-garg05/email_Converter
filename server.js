require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API endpoint for email conversion
app.post('/api/convert', async (req, res) => {
  const { text, tone } = req.body;

  if (!text || !tone) {
    return res.status(400).json({ error: 'Missing text or tone' });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'API key not configured. Please set ANTHROPIC_API_KEY in .env file' });
  }

  const toneDescriptions = {
    professional: 'professional and business-appropriate',
    friendly: 'warm and conversational',
    persuasive: 'compelling and action-oriented',
    concise: 'brief and clear',
    formal: 'highly formal and respectful'
  };

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-opus-4-1',
        max_tokens: 1000,
        messages: [
          {
            role: 'user',
            content: `Convert the following text into a ${toneDescriptions[tone] || 'professional'} email. Return ONLY the email body, no preamble. Keep the core message but improve clarity, grammar, and tone.

Text: ${text}`
          }
        ]
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('API Error:', data);
      return res.status(response.status).json({ error: data.error?.message || 'Failed to convert email' });
    }

    const emailContent = data.content[0]?.text || '';
    res.json({ email: emailContent });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: 'Failed to convert email. Please try again.' });
  }
});

// Serve index.html for root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n✅ Email Converter App running!`);
  console.log(`📱 Open your browser and go to: http://localhost:${PORT}`);
  console.log(`\n💡 Press Ctrl+C to stop the server\n`);
});
