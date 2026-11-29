import Link from "next/link";
import { completeTask, deleteTask, editTask } from "@/app/actions";
import { EditPanel, EditTrigger } from "./Edit";
import { SubmitButton } from "./SubmitButton";
import { dueLabel, todayISO } from "@/lib/dates";
import { prettyPhone, to24h } from "@/lib/format";
import { TASK_TYPES } from "@/lib/constants";
import type { Task } from "@/lib/types";

// One task. Click its name to change it (name, date, time, type) like in Follow Up Boss.
export function TaskRow({ t }: { t: Task }) {
  const overdue = t.due_date < todayISO();
  const panel = `task-${t.id}`;
  return (
    <li className="border-b border-stone-100 px-5 py-3 last:border-0">
      <div className="flex items-center gap-3">
        <form action={completeTask.bind(null, t.id)}>
          <SubmitButton className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-stone-300 text-transparent hover:border-gold hover:text-gold" pendingText="✓">
            ✓
          </SubmitButton>
        </form>
        <div className="min-w-0 flex-1">
          <EditTrigger id={panel} className="font-medium">{t.title}</EditTrigger>
          <p className="text-sm text-stone-500">
            <span className={overdue ? "text-red-600" : ""}>{dueLabel(t.due_date)}{t.due_time ? ` · ${t.due_time}` : ""}</span>
            {t.assigned_to && <> · 👤 {t.assigned_to}</>}
            {t.person_id && t.people?.name && (
              <> · <Link href={`/people/${t.person_id}`} className="text-blue-700 hover:underline">{t.people.name}</Link></>
            )}
            {t.people?.phone && <> · <a href={`tel:${t.people.phone}`} className="hover:text-gold-dark">📞 {prettyPhone(t.people.phone)}</a></>}
          </p>
        </div>
        <span className="chip hidden border-stone-200 bg-stone-50 text-xs sm:inline-flex">{t.type}</span>
      </div>
      <EditPanel id={panel}>
        <form action={editTask.bind(null, t.id, t.person_id)} className="space-y-3">
          <div>
            <label className="label">Task</label>
            <input name="title" defaultValue={t.title} required className="input py-2" />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="label">Date</label>
              <input name="due_date" type="date" defaultValue={t.due_date} required className="input py-2" />
            </div>
            <div>
              <label className="label">Time (optional)</label>
              <input name="due_time" type="time" defaultValue={to24h(t.due_time)} className="input py-2" />
            </div>
            <div>
              <label className="label">Type</label>
              <select name="type" defaultValue={t.type} className="input py-2">
                {!TASK_TYPES.includes(t.type) && <option>{t.type}</option>}
                {TASK_TYPES.map((x) => <option key={x}>{x}</option>)}
              </select>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <SubmitButton className="btn-gold px-4 py-2">Save</SubmitButton>
            <button formAction={completeTask.bind(null, t.id)} className="btn-light px-4 py-2">✓ Mark done</button>
            <button formAction={deleteTask.bind(null, t.id)} className="btn-light px-4 py-2 text-red-700">Delete</button>
          </div>
          {t.fub_task_id ? <p className="text-xs text-stone-500">Changes also go to Follow Up Boss.</p> : null}
        </form>
      </EditPanel>
    </li>
  );
}
