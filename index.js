import inquirer from "inquirer";
import chalk from "chalk";
import { generateQRCode } from "./qr.js";

async function main() {
  console.clear();

  console.log(
    chalk.green.bold("\n🛒 GERADOR DE QR CODE PARA E-COMMERCE\n")
  );

  const { url } = await inquirer.prompt([
    {
      type: "input",
      name: "url",
      message: "Digite a URL do produto:",
      validate: (input) =>
        input.trim() !== "" || "Digite uma URL válida!"
    }
  ]);

  await generateQRCode(url);
}

main();