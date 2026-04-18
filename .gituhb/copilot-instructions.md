# Copilot Instructions — Todo Application

## 🧠 Project Context

This is a Todo application built with:

- React (Vite + TypeScript)
- Function components with hooks
- Tailwind CSS with reusable classes via @apply
- Local state (useState/useReducer)
- Context API only when necessary

The goal is to build a clean, scalable, and production-like UI.

---

## 🧱 Architecture

Use a **layer-based structure**:

src/
components/ → UI components (PascalCase)
hooks/ → custom hooks (camelCase)
services/ → business logic / helpers
context/ → shared state (if needed)
types/ → TypeScript types
utils/ → reusable helpers
styles/ → Tailwind @apply classes

---

## 🧩 Core Features (Todo App)

Always support and respect these features:

- Add todo
- Toggle complete
- Delete todo
- Edit todo (enter edit mode → save → cancel)
- Prevent empty todos
- Trim input before saving
- Disable actions when input is invalid

---

## 🧠 State Management Rules

- Keep todos in parent component (App or similar)
- Pass handlers via props
- Use local state inside components only for UI (e.g. edit input)
- Do NOT duplicate source of truth
- Keep state updates immutable

---

## ✏️ Edit Mode Rules (IMPORTANT)

Editing follows this flow:

1. Enter edit mode (`isEditing = true`)
2. Show input instead of text
3. Use local state for editing text
4. Save → update parent state + exit edit mode
5. Cancel → discard changes + exit edit mode

Rules:

- Do NOT mix edit UI with view UI
- Edit mode should only show:
  - input
  - save button
  - optional cancel button

---

## 🎨 Styling Rules (Tailwind)

- Use Tailwind CSS
- Prefer reusable classes via `@apply` (e.g. `.btn`)
- Keep UI clean and minimal
- Ensure responsive behavior
- Avoid large inline class duplication

---

## 🧪 Naming Conventions

- Components: PascalCase → `TodoItem.tsx`
- Hooks: camelCase → `useTodos.ts`
- Functions: camelCase → `handleSubmit`
- Types: PascalCase → `Todo`

---

## 🧾 TypeScript Rules

- Type all props
- Type function parameters when needed
- Avoid overengineering types
- Avoid `any` unless necessary

---

## 🧹 Code Style

- Strict and structured
- Clear separation of concerns
- Small, focused components
- Avoid deeply nested logic
- Prefer readability over cleverness

---

## 🧠 React Patterns

- Controlled inputs for forms
- Lift state up when needed
- Use conditional rendering for modes (view/edit)
- Use useEffect only for side effects
- Keep logic predictable

---

## 💬 Comment Strategy

Follow this comment style:

- Use comments to explain WHY, not WHAT
- Use prefixes:
  - // WHY:
  - // TODO:
  - // FIXME:

Add comments for:

- non-obvious logic
- edge cases
- state synchronization
- edit mode behavior

Do NOT comment obvious code

---

## 🌵 Git Commit Guidelines

- **Format:** Use conventional commit format: `type(scope): description`
- **Allowed Types:** feat, fix, docs, style, refactor, perf, test, chore, ci
- **Scope:** Include a scope when changes affect a specific module (e.g., api, ui, auth).
- **Imperative Mood:** Use the imperative mood (e.g., "Add feature" not "Added feature").
- **Constraints:** - Subject line must be under 50 characters.
  - Analyze only the staged diff to determine changes.
- **Emoji Legend:** Start every commit with exactly one emoji:
  - ✨ `feat` (New features)
  - 🐛 `fix` (Bug fixes)
  - 📝 `docs` (Documentation)
  - 🎨 `style` (CSS, formatting, no logic change)
  - ♻️ `refactor` (Code restructuring)
  - ⚡ `perf` (Performance improvements)
- **Structure:** - Use a well-structured body for complex changes.
  - Explain the **What** and **Why**, using bullet points (\*) for clarity.
  - If a change is breaking, add a ! after the type/scope and include BREAKING CHANGE: in the footer

## 🧪 UX Rules

- Disable buttons when input is invalid
- Trim user input before saving
- Provide clear visual feedback (hover, disabled, editing)
- Keep layout responsive and clean
- Avoid UI clutter

---

## 🚀 Copilot Behavior Guidelines

When generating code:

## 🧪 UX Rules

- Disable buttons when input is invalid
- Trim user input before saving
- Provide clear visual feedback (hover, disabled, editing)
- Keep layout responsive and clean
- Avoid UI clutter

---

## 🚀 Copilot Behavior Guidelines

When generating code:

- Follow existing architecture strictly
- Keep components small and reusable
- Use TypeScript properly (balanced strictness)
- Respect Tailwind + @apply styling pattern
- Implement full feature flows (not partial)
- Avoid shortcuts or hacks
- Keep logic clean and predictable
- Prefer clarity over brevity

---

## ❌ What to Avoid

- Mixing edit and view UI
- Duplicating state
- Uncontrolled inputs
- Overly complex components
- Inline styling chaos
- Missing validation (e.g. empty todos)

---

## 🏁 Goal

Generate code that feels like:

- clean
- maintainable
- production-ready
- easy to extend
