import Image from "next/image";
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { list_tasks } from "@/db/schema";
import { eq } from "drizzle-orm"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { addNewTask } from "./actions";
import { db } from "@/db/db";
import { deleteTask } from "./actions";

interface Task{
  id: number
  author: string
  task_title: string
  task_description: string
  task_available: boolean
}

export async function getTaskInf() {
  return db
    .select({
      id: list_tasks.id,
      author: list_tasks.author,
      task_title: list_tasks.task_title,
      task_description: list_tasks.task_description,
      task_available: list_tasks.task_available,
    })
    .from(list_tasks)
}

export async function deleteTaskFrombd(TaskId:number) {
  return db.delete(list_tasks).where(eq(list_tasks.id, TaskId))
}

export default async function Home() {
  const TasksInfo = await getTaskInf()
  const i = 3

  return (
    <div className="">
      <form action={addNewTask} className="flex gap-2 py-5 px-5">
        <input 
          name="author"
          placeholder="Автор"
          className="border px-2 py-1 text-sm"
        />

        <input
          name="task_title"
          placeholder="Название задачи"
          className="border px-2 py-1 text-sm"
        />

        <input
          name="task_description"
          placeholder="Описание задачи"
          className="border px-2 py-1 text-sm"
        />

        <FieldGroup className="">
          <Field orientation="horizontal">
            <Checkbox id="terms-checkbox-basic" name="task_available" />
            <FieldLabel htmlFor="terms-checkbox-basic">
              Выполнена ли задача?
            </FieldLabel>
          </Field>
        </FieldGroup>

        <button className="border px-3 py-1 text-sm">
          Добавить
        </button>
      </form>

      <div className="px-10 py-10 grid grid-cols-3 gap-4">
        {TasksInfo.map((TaskInfo)=>(
          <Card key={TaskInfo.id} className="w-80">
          <CardHeader>
            <CardTitle>{TaskInfo.task_title}</CardTitle>
            <CardDescription>{TaskInfo.author}</CardDescription>
          </CardHeader>
          <CardContent>
            <p>{TaskInfo.task_description}</p>
          </CardContent>
          <CardFooter>
            <p>{TaskInfo.task_available ? "Выполнено" : "Не выполнено"}</p>
          
            {/* <form>
              <button className="border px-3 py-1 text-sm" onClick={deleteTask(TaskInfo.id)}>
                Удалить
              </button>
            </form> */}
          </CardFooter>
        </Card>
        ))}
      </div>

    </div>
  );
}
