"use server"

import { db } from "@/db/db"
import { list_tasks } from "@/db/schema"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { Form } from "radix-ui"

export async function addNewTask(formData: FormData) {
    const author = formData.get("author") as string
    const task_title = formData.get("task_title") as string
    const task_description = formData.get("task_description") as string
    const task_available = Boolean(formData.get("task_available"))

    if (!author || !task_title || !task_description) return

    await db.insert(list_tasks).values({author,task_title,task_description,task_available})
    revalidatePath("/")
}

export async function deleteTask(TaskId:number) {
    return db.delete(list_tasks).where(eq(list_tasks.id, TaskId))
}