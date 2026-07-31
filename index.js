import OpenAI from "openai";
import readline from "readline";

// የ OpenAI API ቁልፍዎን እዚህ ያስገቡ
const openai = new OpenAI({ apiKey: "YOUR_OPENAI_API_KEY" });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function chatWithData() {
  console.log("🤖 የዳታ አናሊስት ቦት ዝግጁ ነው! ጥያቄዎትን ይጠይቁ (ለመውጣት exit ይበሉ):\n");

  rl.question("ጥያቄ: ", async (userInput) => {
    if (userInput.toLowerCase() === "exit") {
      rl.close();
      return;
    }

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "እርስዎ ባለሙያ የዳታ አናሊስት (Data Analyst) ነዎት። ተጠቃሚው ለሚያቀርባቸው ጥያቄዎች ጠቃሚ እና ትንተናዊ ምላሾችን ይሰጣሉ።" },
          { role: "user", content: userInput }
        ],
      });

      console.log("\nመልስ:", completion.choices[0].message.content, "\n");
    } catch (error) {
      console.error("ስህተት ተፈጥሯል:", error.message);
    }

    chatWithData(); // ቀጣይ ጥያቄዎችን መቀበል እንዲቀጥል
  });
}

chatWithData();