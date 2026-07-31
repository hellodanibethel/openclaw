import OpenAI from "openai";
import readline from "readline";

// እዚህጋር quotation mark (" ") ውስጥ የእርስዎን ትክክለኛ OpenAI API Key ይጻፉ
const openai = new OpenAI({ apiKey: "እዚህጋር_የእርስዎን_ትክክለኛ_API_Key_ይጻፉ" });

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function chatWithData() {
  rl.question("ጥያቄ: ", async (userInput) => {
    if (userInput.toLowerCase() === "exit") {
      rl.close();
      return;
    }

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "እርስዎ ባለሙያ ረዳት ነዎት (Data Assistant)" },
          { role: "user", content: userInput }
        ],
      });

      console.log("\nመልስ:", completion.choices[0].message.content, "\n");
    } catch (error) {
      console.error("ስህተት ተፈጥሯል:", error.message);
    }

    chatWithData(); 
  });
}

chatWithData();