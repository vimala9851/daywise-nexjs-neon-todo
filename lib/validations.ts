import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters."),
  email: z.email("Enter a valid email address."),
  password: z.string().min(8, "Password must contain at least 8 characters.")
});

export const taskSchema = z.object({
  title: z.string().trim().min(2, "Enter a task title."),
  subject: z.string().trim().min(1, "Choose a subject."),
  topic: z.string().trim().min(1, "Enter a topic."),
  description: z.string().optional(),
  dueDate: z.iso.date("Choose a valid due date."),
  startTime: z.string().optional(),
  endTime: z.string().optional()
});
