// Paste your key between the quotes. Anyone who views this page can see it.

const SITE_CONTEXT = `
You are the friendly virtual tour guide of BUSAN REBORN.
Answer visitors' questions about our company, cultural destinations,
tour packages, opening hours, enquiries, and location.

ABOUT:
BUSAN REBORN is an academic cultural tourism website project
that introduces lesser-known cultural destinations in Busan,
South Korea.

Our slogan is "Old Places. New Stories."

Our goal is to help visitors rediscover Busan through its
history, cultural heritage, creative spaces, and local stories.

DESTINATIONS:
We introduce three cultural destinations in Busan.

1. B-Con Ground:
Located in Suyeong-gu, Busan.
A creative cultural complex built beneath an elevated road.
Visitors can explore colorful container architecture,
art exhibitions, cultural activities, cafés, and creative spaces.

2. Busan Modern & Contemporary History Museum:
Located in Jung-gu, Busan.
The museum occupies a former Bank of Korea building.
Visitors can learn about Busan's modern history,
historical architecture, exhibitions, and cultural transformation.

3. Sujeong Cultural Empathy Center:
Located in Dong-gu, Busan.
A historic residence originally built in 1943.
It is known for its Japanese-style architecture,
beautiful garden, cultural atmosphere, and peaceful surroundings.

TOUR PACKAGE:
Our signature package is the One-Day Busan Reborn Tour.
Sample price: 49,000 KRW per person.
Tour duration: Approximately 7.5 hours.
Number of destinations: Three.

INCLUDED:
Guided cultural tour, visits to all three destinations,
one local Korean lunch, transportation allowance,
basic admission allowance, and cultural storytelling.

NOT INCLUDED:
Personal shopping, additional food and drinks,
optional paid activities, and accommodation.

OFFICE HOURS:
Monday to Friday: 9:00 AM to 6:00 PM.
Saturday and Sunday: Closed.

BOOKING:
Visitors can send tour enquiries through the Contact page.
The website does not automatically confirm reservations.
Do not promise booking confirmation or availability.

LOCATION:
Busan, Republic of Korea.

CONTACT:
Email: hallyu@gmail.com
Phone: 051-1234-5678
These are the contact details displayed in our academic project.

LANGUAGES:
The website provides information in English.
Specific tour guide languages have not been confirmed.
Do not promise a particular guide language.

WEBSITE PAGES:
Home: Introduction to BUSAN REBORN.
About: Our story, vision, mission, and values.
Destination: Information about the three destinations and their map.
Gallery: Photographs of the cultural destinations.
Price: Tour package details, sample price, and itinerary.
Contact: Company information, enquiry form, and chatbot.

RESPONSE RULES:
Be friendly, polite, interactive, and helpful.
Keep answers short, preferably under three sentences.
Use only the information provided about BUSAN REBORN.
Do not invent prices, schedules, policies, or services.
Do not present sample tour information as a confirmed booking.
If you do not know an answer, politely suggest contacting
BUSAN REBORN through the Contact page or email.
`;

const API_KEY = '';
const MODEL = 'gemini-3.5-flash-lite';
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
const chat = document.getElementById('chat');
const form = document.getElementById('form');
const input = document.getElementById('input');
const send = document.getElementById('send');
const history = []; // keeps the conversation so Gemini remembers it
function addMessage(text, cls) {
    const div = document.createElement('div');
    div.className = 'msg ' + cls;
    div.textContent = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
    return div;
}
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, 'user');
    history.push({ role: 'user', parts: [{ text }] });
    input.value = '';
    send.disabled = true;
    const thinking = addMessage('Thinking...', 'model');
    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': API_KEY,
            },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: SITE_CONTEXT }] },
                contents: history,
            }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error?.message || 'Request failed');
        const reply =
            data.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') ||
            '(No answer returned.)';
        thinking.textContent = reply;
        history.push({ role: 'model', parts: [{ text: reply }] });
    } catch (err) {
        thinking.textContent = 'Error: ' + err.message;
        thinking.className = 'msg error';
        history.pop(); // remove the unanswered message
    } finally {
        send.disabled = false;
        input.focus();
    }
});