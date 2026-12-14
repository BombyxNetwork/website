import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const pdf = await readFile(join(process.cwd(), "../docs/whitepaper/bombyx-whitepaper.pdf"));
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="bombyx-whitepaper.pdf"',
    },
  });
}
