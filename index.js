const mineflayer = require("mineflayer");
const { pathfinder, Movements, goals } = require("mineflayer-pathfinder");

let bot;

function createBot() {
  console.log("🚀 Bot probeert te verbinden...");

  bot = mineflayer.createBot({
    host: "not_unstable.aternos.me", // ← ZET HIER JOUW ECHTE SERVERNAAM
    port: 25565,
    username: "NyxBot24_7",
    version: "1.21.11",
    auth: "offline",
    checkTimeoutInterval: 30000,
  });

  bot.loadPlugin(pathfinder);

  bot.on("login", () => {
    console.log("✅ Bot is ingelogd volgens Mineflayer!");
  });

  bot.on("spawn", () => {
    console.log("🎉 Bot is echt gespawnd in de server! Anti-sleep actief.");
    const mcData = require("minecraft-data")(bot.version);
    const movements = new Movements(bot, mcData);
    bot.pathfinder.setMovements(movements);

    setInterval(() => {
      if (bot.entity) {
        const x = bot.entity.position.x + (Math.random() * 40 - 20);
        const z = bot.entity.position.z + (Math.random() * 40 - 20);
        bot.pathfinder.setGoal(new goals.GoalXZ(x, z));
      }
    }, 8000);
  });

  bot.on("kicked", (reason) => console.log("❌ Kicked:", reason));
  bot.on("error", (err) => console.log("❌ Error:", err));
  bot.on("end", () => {
    console.log("🔄 Verbinding verbroken, opnieuw proberen...");
    setTimeout(createBot, 8000);
  });
}

createBot();
