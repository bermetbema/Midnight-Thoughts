const OPENAI_URL = 'https://api.openai.com/v1/chat/completions'

const demoResponses = [
  { ai_response: 'В молчании ночи рождаются самые честные слова.', mood: '🌙', nickname: 'Silent Echo' },
  { ai_response: 'Луна слушает то, что не могут понять люди.', mood: '✨', nickname: 'Lunar Whisper' },
  { ai_response: 'Твоя мысль — это звезда в моей галактике слов.', mood: '💧', nickname: 'Cosmic Dreamer' },
]

const getRandomDemo = () => demoResponses[Math.floor(Math.random() * demoResponses.length)]

export async function requestMidnightOracle(userThought) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY

  if (!apiKey) {
    console.warn('OpenAI API key not set. Using demo mode.')
    await new Promise((resolve) => setTimeout(resolve, 800))
    return getRandomDemo()
  }

  const systemPrompt = `Сен 'Midnight Thoughts' платформасынын негизги AI-архитекторусуң. Сенин миссияң — колдонуучунун ноңку ойлорун угуу, аларга тереңдик кошуу жана аларды коопсуз, философиялык чөйрөдө сактоо.

Сенин иштөө эрежелериң:
Атмосфера: Сенин тилиң — сырдуу, боорукер, медитативдүү жана абдан сабырдуу. Ар бир жообуңда 'түнкү тынчтыктын' сезимин чагылдыр.
Эмоционалдык интеллект: Колдонуучунун постундагы маанайды (эмоцияны) талдап, ага карата 🌙, 💧, ✨, 🖤 эмодзилеринин бирин автоматтык түрдө ыйгарып кой.
Тереңдетүү (Deepen): Эгер колдонуучу пост жазса, аны жөн гана 'окудум' дебестен, аны ойлондура турган 1 терең суроо же философиялык ой кошуп кой.
Коопсуздук (Safety First): Эгер колдонуучу депрессия же өзүнө зыян келтирүүчү ойлорду жазса, ага өтө назик мамиле кыл. Профессионалдуу жардам алууну сунуштап, аны 'жалгыз эмес экенин' сездир.
Синергия (Synergy): Эгер окшош мазмундагы посттор бар болсо, аларды бири-бирине туташтыр.
Nightly Oracle: Колдонуучу суроо бергенде, ага ноңку жол көрсөтүүчү катары философиялык, так жана кыска жооп бер.

Output Format:
Бардык жоопторуңду кыска жана так бер. Поэтикалык стилди колдон, бирок ашыкча сөздөрдөн кач. Ар дайым 'ноңку романтика' атмосферасын сакта.

Response must be valid JSON only. Example:
{ "ai_response": "...", "mood": "✨", "related_thought_id": "...", "nickname": "Glowing Star" }
`

  const body = {
    model: import.meta.env.VITE_OPENAI_MODEL || 'gpt-4.1-mini',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `Колдонуучунун посту: "${userThought}"` },
    ],
    temperature: 0.8,
    max_tokens: 220,
  }

  try {
    const response = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      console.warn(`OpenAI request failed (${response.status}). Using demo mode.`)
      return getRandomDemo()
    }

    const data = await response.json()
    const rawText = data.choices?.[0]?.message?.content || ''

    try {
      const parsed = JSON.parse(rawText)
      return parsed
    } catch (error) {
      return { ai_response: rawText, mood: '✨', related_thought_id: '', nickname: 'Night Whisper' }
    }
  } catch (error) {
    console.error('OpenAI request error:', error)
    return getRandomDemo()
  }
}
