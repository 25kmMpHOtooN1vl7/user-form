# User Form

> You have about **40 minutes**. Work through **Part 1** first — you do **not** need to finish everything. We care most about your **thinking process**: talk through your approach, tradeoffs, and questions as you work.
>
> Before coding, talk through your approach.
>
> **Docs & lookup:** React docs, MDN, and Google are fine for **syntax, APIs, and library usage** (e.g. controlled inputs, `useState`, string formatting). Please do **not** search for full solutions or step-by-step guides for this exercise.

## Context

Build a small app for creating and listing users — similar to capturing a contact in a CRM.

Each user has:

- **First name**
- **Last name**
- **Phone number**
- **Email**

You decide the layout and styling. Data can stay **in memory** (no API or localStorage required).

## Provided

- Vite + React + TypeScript starter (page title and basic styles)
- Empty `User` type in `src/types.ts` — define the fields you need

---

## Part 1 — Form and list

Build a form with fields for first name, last name, phone, and email.

- **Create** button is **disabled** until all four fields are **non-empty**
- Phone can be a plain text field in Part 1 (any non-empty value)
- On **Create**, add the user to a list shown **below** the form, then **clear** the form for the next entry
- List order does not matter yet

---

## Part 2 — Phone formatting and sorting

### Phone formatting

Format the phone **as the user types** — dashes should appear as soon as there are enough digits, not only after all 10 are entered:

- US phone numbers only — **10 digits** max
- Strip non-digit characters as the user types
- Insert a dash after the 3rd and 6th digits when those digits exist
- **Create** stays disabled until the phone is a complete, valid 10-digit number (`123-456-7890`)

Examples while typing:

| User types | Field shows |
|------------|-------------|
| `1` | `1` |
| `123` | `123` |
| `1234` | `123-4` |
| `123456` | `123-456` |
| `1234567` | `123-456-7` |
| `1234567890` | `123-456-7890` |

### Sorting

Display users sorted by **first name**, then **last name** (A→Z).

---

## Bonus (if time permits)

- **Email validation** — reject invalid emails before creating a user (show a simple message; your rules are fine as long as you explain them)
- **No duplicates** — do not allow two users with the same email (case-insensitive)

---

## Example list entry (field names may vary)

```json
{
  "firstName": "Ada",
  "lastName": "Lovelace",
  "phone": "123-456-7890",
  "email": "ada@example.com"
}
```
