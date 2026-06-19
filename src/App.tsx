import type { User } from "./types"

export default function App() {
  const users: User[] = []

  return (
    <main>
      <h1>User Form</h1>
      <p className="subtitle">
        Part 1: form and list. Part 2: phone formatting and sorting.
      </p>

      <section className="panel">
        <h2>Create user</h2>
        {/* TODO Part 1: form fields, Create button, clear form on submit */}
      </section>

      <section className="panel">
        <h2>Users</h2>
        {users.length === 0 ? (
          <p className="muted">No users yet.</p>
        ) : (
          <ul className="user-list">
            {/* TODO Part 1: render users. Part 2: sort by first name, then last name */}
          </ul>
        )}
      </section>
    </main>
  )
}
