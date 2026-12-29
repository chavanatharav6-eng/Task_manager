import { useEffect, useState } from "react";

async function api(path = "", method = "GET", body) {
  const res = await fetch(`/api/tasks${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Request failed. Check that the server is running.");
  return res.json();
}

const empty = { title: "", description: "" };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = async () => setTasks(await api());
  const run = async (action) => {
    try {
      setError("");
      await action();
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => { run(async () => {}); }, []);

  const reset = () => { setForm(empty); setEditId(null); };

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    run(async () => {
      await api(editId ? `/${editId}` : "", editId ? "PUT" : "POST", form);
      reset();
    });
  };

  return (
    <main>
      <h1>My tasks</h1>
      <form onSubmit={submit}>
        <input placeholder="Task title" value={form.title} required
          onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <textarea placeholder="Description (optional)" value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div>
          <button>{editId ? "Save changes" : "Add task"}</button>
          {editId && <button type="button" onClick={reset}>Cancel</button>}
        </div>
      </form>

      {error && <p role="alert">{error}</p>}
      {!error && tasks.length === 0 && <p>No tasks yet. Add your first one above.</p>}

      <ul>
        {tasks.map((t) => (
          <li key={t._id} className={t.completed ? "done" : ""}>
            <input type="checkbox" checked={t.completed} aria-label={`Done: ${t.title}`}
              onChange={() => run(() => api(`/${t._id}`, "PUT", { completed: !t.completed }))} />
            <section>
              <h2>{t.title}</h2>
              <p>{t.description}</p>
            </section>
            <button onClick={() => { setEditId(t._id); setForm({ title: t.title, description: t.description }); }}>
              Edit
            </button>
            <button onClick={() => run(async () => {
              await api(`/${t._id}`, "DELETE");
              if (editId === t._id) reset();
            })}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
