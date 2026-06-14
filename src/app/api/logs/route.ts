import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

const DATA_PATH = path.join(process.cwd(), "src/data/logs.json");

async function ensureDataFile() {
  try {
    await fs.access(DATA_PATH);
  } catch {
    try {
      const dir = path.dirname(DATA_PATH);
      await fs.mkdir(dir, { recursive: true });
      await fs.writeFile(DATA_PATH, JSON.stringify({ title: "Placement Prep", logs: [] }, null, 2));
    } catch (e) {
      console.warn("Failed to create or write default logs.json on disk (likely read-only filesystem):", e);
    }
  }
}

export async function GET() {
  await ensureDataFile();
  try {
    const fileContents = await fs.readFile(DATA_PATH, "utf8");
    const data = JSON.parse(fileContents);
    return NextResponse.json(data);
  } catch {
    // Return a default structure instead of crashing if the file cannot be read
    return NextResponse.json({ title: "Placement Prep", logs: [] });
  }
}

export async function POST(request: Request) {
  await ensureDataFile();
  try {
    const payload = await request.json();
    await fs.writeFile(DATA_PATH, JSON.stringify(payload, null, 2));
    return NextResponse.json({ success: true });
  } catch (e) {
    console.warn("Failed to write updated logs to disk (likely read-only filesystem):", e);
    // Return success: false instead of throwing 500 to keep application working
    return NextResponse.json({ success: false, error: "Failed to persist to server disk" });
  }
}
