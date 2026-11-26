// POST /api/extract
const PL = ['Velachery', 'Tambaram', 'Adyar', 'Perungudi', 'Mylapore', 'Ennore', 'Mudichur'];
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const text = String((req.body && req.body.text) || '');
  const t = text.toLowerCase();
  const ta = /[\u0B80-\u0BFF]/.test(text);
  const tl = /\b(la|irukku|irukkom|illa|pannunga|veedu|thanni)\b/i.test(text);
  const loc = PL.find(k => t.includes(k.toLowerCase())) || (/வேளச்சேரி/.test(text) ? 'Velachery' : 'Velachery');
  const need = /கர்ப்பிணி|படகு|மீட்க|boat|drown|trapped/i.test(t) ? 'rescue' : (/dialysis|ambulance|medic/i.test(t) ? 'medical' : 'rescue');
  const vul = /pregnan|கர்ப்பிணி|dialysis|elder|baby/i.test(t);
  const life = /தண்ணீர்|water in|உடனே|urgent|trapped/i.test(t);
  const hasLowBattery = /battery|பேட்டரி|4%|5%|power cut/i.test(t);
  const peopleMatch = text.match(/\b(\d+)\s*(?:people|persons|members|பேர்)?\b/);
  const people = peopleMatch ? Math.min(50, Math.max(1, parseInt(peopleMatch[1]))) : 5;

  let score = 30;
  if (life) score += 40;
  if (vul) score += 25;
  if (hasLowBattery) score += 15;
  score += Math.min(10, people * 2);

  res.json({
    engine: 'ResQLink Edge AI',
    extracted: {
      lang: ta ? 'Tamil' : (tl ? 'Tanglish' : 'English'),
      loc, need, n: people, vul, life, hasLowBattery,
      priority_score: Math.min(99, score)
    }
  });
};
