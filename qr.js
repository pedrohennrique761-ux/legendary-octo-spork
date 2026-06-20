import QRCode from "qrcode";
import chalk from "chalk";

export async function generateQRCode(url) {
  try {
    console.log(chalk.yellow("\nGerando QR Code...\n"));

    const qr = await QRCode.toString(url, {
      type: "terminal",
      small: true
    });

    console.log(qr);

    await QRCode.toFile("produto-qrcode.png", url);

    console.log(
      chalk.green(
        "\n✅ QR Code salvo com sucesso em: produto-qrcode.png\n"
      )
    );
  } catch (error) {
    console.log(chalk.red("Erro ao gerar QR Code:", error));
  }
}