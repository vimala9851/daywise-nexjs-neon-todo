import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { taskSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const status = request.nextUrl.searchParams.get("status");
  const subject = request.nextUrl.searchParams.get("subject");
  const tasks = await prisma.task.findMany({
    where: { ownerId: user.id, ...(status ? { status: status as "PENDING" | "IN_PROGRESS" | "COMPLETED" } : {}), ...(subject ? { subject } : {}) },
    orderBy: { dueDate: "asc" }
  });
  return NextResponse.json(tasks);
}

export async function POST(request: NextRequest) {
  const user = await getSession();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.role !== "EMPLOYEE") return NextResponse.json({ error: "Forbidden: employees only" }, { status: 403 });
  const body = await request.json();
  const parsed = taskSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  const task = await prisma.task.create({ data: { ...parsed.data, dueDate: new Date(`${parsed.data.dueDate}T00:00:00.000Z`), ownerId: user.id } });
  return NextResponse.json(task, { status: 201 });
}
