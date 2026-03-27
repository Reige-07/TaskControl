import { title } from "process"
import {db} from "./db"
import {list_tasks} from "./schema"
import {eq} from "drizzle-orm"

export async function addNewTask(
    author: string, 
    task_title: string, 
    task_description: string, 
    task_available: boolean) {
    return db.insert(list_tasks).values({
        author, 
        task_title, 
        task_description, 
        task_available
    }).returning()
}

