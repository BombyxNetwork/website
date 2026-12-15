import { sites } from "@/lib/sites";

export const dynamic = "force-static";

export function GET() {
  const rules = [`/developer-guide ${sites.docs.replace(/\/$/, "")}/guides/quickstart 301`];
  for (const name of ["ecosystem", "explorer", "wallet", "console", "provider", "faucet", "status", "developers", "docs"] as const) {
    const url = sites[name].replace(/\/$/, "");
    rules.push(`/${name} ${url} 302`, `/${name}/* ${url}${url === "/building" ? "" : "/:splat"} 302`);
  }
  return new Response(rules.join("\n") + "\n");
}
