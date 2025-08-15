const fetch = (...args) => import('node-fetch').then(({default:fetch})=>fetch(...args));

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== 'POST') {
      return { statusCode: 405, body: 'Method Not Allowed' };
    }

    const TELE_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const TELE_CHAT = process.env.TELEGRAM_CHAT_ID;

    if(!TELE_TOKEN || !TELE_CHAT){
      return { statusCode: 500, body: 'Server misconfigured: TELEGRAM env missing' };
    }

    let body = {};
    try { body = JSON.parse(event.body || '{}'); } catch(e){}

    const data = body.payload || body;

    function mdEscape(s=''){ return String(s).replace(/[_*[\]()~`>#+\\-=|{}.!]/g, '\\\\$&'); }

    const lines = [];
    lines.push('*Trading Game Notification*');
    if(body.type) lines.push(`*Type:* ${mdEscape(body.type)}`);
    if(data.action) lines.push(`*Action:* ${mdEscape(data.action)}`);

    if(data.user){
      lines.push(`*Name:* ${mdEscape(data.user.name||'')}`);
      lines.push(`*Phone:* ${mdEscape(data.user.phone||'')}`);
      if(data.user.email) lines.push(`*Email:* ${mdEscape(data.user.email||'')}`);
      if(data.user.image) lines.push(`*Image:* ${mdEscape(data.user.image||'')}`);
    }

    if(data.amount) lines.push(`*Amount:* ৳${mdEscape(data.amount)}`);
    if(data.message) lines.push(`*Note:* ${mdEscape(data.message)}`);
    if(data.time) lines.push(`*Time:* ${mdEscape(data.time)}`);

    const text = lines.join('\\n');

    const tgUrl = `https://api.telegram.org/bot${TELE_TOKEN}/sendMessage`;
    const resp = await fetch(tgUrl, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ chat_id: TELE_CHAT, text, parse_mode: 'Markdown' })
    });
    const j = await resp.json();
    if(!j.ok){
      return { statusCode: 500, body: `Telegram error: ${JSON.stringify(j)}` };
    }

    return { statusCode: 200, body: JSON.stringify({ ok:true }) };
  } catch (err) {
    return { statusCode: 500, body: 'Server error: ' + String(err.message) };
  }
};
