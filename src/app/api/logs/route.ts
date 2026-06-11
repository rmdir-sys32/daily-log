import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

const DATA_PATH = path.join(process.cwd(), "src/data/logs.json");

async function ensureDataFile() {
  try {
    await fs.access(DATA_PATH);
  } catch {
    const dir = path.dirname(DATA_PATH);
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(DATA_PATH, JSON.stringify({ title: "Placement Prep", logs: [] }, null, 2));
  }
}

export async function GET() {
  await ensureDataFile();
  try {
    const fileContents = await fs.readFile(DATA_PATH, "utf8");
    const data = JSON.parse(fileContents);
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to read logs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  await ensureDataFile();
  try {
    const payload = await request.json();
    await fs.writeFile(DATA_PATH, JSON.stringify(payload, null, 2));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to save logs" }, { status: 500 });
  }
}
