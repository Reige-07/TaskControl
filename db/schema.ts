import { sqliteTable, integer, text, blob } from "drizzle-orm/sqlite-core";
import { Content } from "next/font/google";
import { title } from "process";


export const list_tasks = sqliteTable("list_tasks",{
    id: integer("id").primaryKey({autoIncrement: true}),
    author: text("author").notNull(),
    task_title: text("title").notNull(),
    task_description: text("description").notNull(),
    task_available: integer("available", {mode: 'boolean'}),
})