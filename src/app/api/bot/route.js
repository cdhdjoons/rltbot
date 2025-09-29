require('dotenv').config();
const { Bot } = require("grammy");

// Telegram 봇 토큰
const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

// 봇 초기화
await bot.init();

// /start 명령어 처리
bot.command("start", async (ctx) => {
  const keyboard = {
    inline_keyboard: [
      [{ text: "🔘 Start Now", web_app: { url: "https://randomlottodraw.vercel.app/" } }],  // 게임 링크 수정
      [{ text: "💬 Telegram", url: "https://t.me/random_lotto_official" }],
      [{ text: "🧵 Twitter (X)", url: "https://x.com/Randomlott0" }],
      [{ text: "🌐 Website", url: "https://randomlotto-token.com" }],
      [{ text: "📄 Whitepaper", url: "https://rlt-1.gitbook.io/rlt-docs/" }],
    ],
  };

  const message = `
🎯 Welcome to RandomLotto - The Fair $1 Blockchain Lottery.

You've just entered a provably fair lottery platform where every entry is transparent, every draw is on-chain, and every participant earns rewards in $RLT tokens.

📌 Here's what you can do with this bot:
🎟 Join Draws - Enter with just $1 and join global lotteries
💎 Earn RLT - Get 10 RLT tokens for every $1 entry
🔥 Deflationary Burns - 20% of RLT-only draw fees are burned
🏆 Win Instantly - Smart contracts select winners & auto-distribute prizes
👤 Track Profile - See your entries, winnings, and token balance
🌍 Play Fair - All results are verifiable on BNB Smart Chain

🚀 This isn't just luck.
It's the future of transparent, global lottery — and you're part of it.

  `;

  const pngUrl = 'https://rltbot.vercel.app/rltpic.png';  // public 폴더에 있는 이미지 파일 경로

  // ✅ GIF + 메시지 + 버튼을 한 번에 보냄
  await ctx.replyWithPhoto(pngUrl, {
    caption: message,
    reply_markup: keyboard,
    parse_mode: "Markdown",
  });
});

// ✅ Vercel 서버리스 API로 실행
export async function POST(req) {
  try {
    const body = await req.json();
    await bot.handleUpdate(body);
    return new Response("OK", { status: 200 });
  } catch (error) {
    console.error("Bot Error:", error);
    return new Response("Error", { status: 500 });
  }
}

