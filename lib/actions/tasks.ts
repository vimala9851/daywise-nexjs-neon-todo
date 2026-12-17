"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireEmployee } from "@/lib/auth";
import { taskSchema } from "@/lib/validations";

function parseTask(formData: FormData) {
  return taskSchema.safeParse({
    title: formData.get("title"),
    subject: formData.get("subject"),
    topic: formData.get("topic"),
    description: formData.get("description") || "",
    dueDate: formData.get("dueDate"),
    startTime: formData.get("startTime") || "",
    endTime: formData.get("endTime") || ""
  });
}

export type TaskActionState = { error?: string; success?: string };

export async function createTaskAction(_prev: TaskActionState, formData: FormData): Promise<TaskActionState> {
  const user = await requireEmployee();
  const parsed = parseTask(formData);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check the task details." };

  await prisma.task.create({
    data: {
      ...parsed.data,
      dueDate: new Date(`${parsed.data.dueDate}T00:00:00.000Z`),
      ownerId: user.id
    }
  });
  await prisma.activity.create({ data: { userId: user.id, message: `Created task: ${parsed.data.title}` } });
  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return { success: "Task created successfully." };
}

export async function updateTaskAction(_prev: TaskActionState, formData: FormData): Promise<TaskActionState> {
  const user = await requireEmployee();
  const id = String(formData.get("id") ?? "");
  const parsed = parseTask(formData);
  if (!id || !parsed.success) return { error: parsed.success ? "Task ID is missing." : parsed.error.issues[0]?.message };

  const result = await prisma.task.updateMany({
    where: { id, ownerId: user.id },
    data: {
      ...parsed.data,
      dueDate: new Date(`${parsed.data.dueDate}T00:00:00.000Z`)
    }
  });
  if (!result.count) return { error: "Task not found or you do not own this task." };

  await prisma.activity.create({ data: { userId: user.id, message: `Updated task: ${parsed.data.title}` } });
  revalidatePath("/dashboard");
  revalidatePath("/admin");
  return { success: "Task updated successfully." };
}

export async function deleteTaskAction(formData: FormData) {
  const user = await requireEmployee();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Task ID is required.");

  const result = await prisma.task.deleteMany({ where: { id, ownerId: user.id } });
  if (!result.count) throw new Error("Task not found or you do not own this task.");

  await prisma.activity.create({ data: { userId: user.id, message: "Deleted a task" } });
  revalidatePath("/dashboard");
  revalidatePath("/admin");
}

export async function toggleTaskAction(formData: FormData) {
  const user = await requireEmployee();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !["PENDING", "IN_PROGRESS", "COMPLETED"].includes(status)) {
    throw new Error("Invalid task update.");
  }

  const result = await prisma.task.updateMany({
    where: { id, ownerId: user.id },
    data: {
      status: status as "PENDING" | "IN_PROGRESS" | "COMPLETED",
      completedAt: status === "COMPLETED" ? new Date() : null
    }
  });
  if (!result.count) throw new Error("Task not found or you do not own this task.");
  revalidatePath("/dashboard");
  revalidatePath("/admin");
}
