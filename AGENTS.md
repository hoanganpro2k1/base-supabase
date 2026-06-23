# AGENTS.md

## Language

Always respond in Vietnamese unless explicitly requested otherwise.

---

## Project Context

Before answering, planning, refactoring, debugging, or generating code:

1. Read and follow all instructions inside:

```text
.agent/
```

Especially:

```text
.agent/rules/
.agent/context/
.agent/decisions/
.agent/examples/
```

The `.agent` directory is the primary source of project knowledge.

Priority order:

1. Existing codebase
2. .agent/examples
3. .agent/decisions
4. .agent/rules
5. AGENTS.md

---

## Next.js MCP (MANDATORY)

This project uses the latest Next.js App Router.

For any Next.js-related task:

1. Initialize Next.js MCP first.
2. Use Next.js MCP documentation before relying on model knowledge.
3. Treat MCP documentation as the source of truth.
4. Verify APIs and behavior through MCP documentation.
5. Never assume behavior from older Next.js versions.

If MCP is unavailable:

- Read relevant documentation from:

```text
node_modules/next/dist/docs/
```

before generating code.

---

## Backend Integration

When implementing API-related features:

- Never assume endpoints.
- Never assume request or response payloads.
- Never invent DTOs.
- Always inspect backend implementation first.
- Frontend must match backend behavior exactly.

Backend path:

```text
[TODO: BACKEND_PATH]
```

Local API:

```text
http://localhost:3001
```

---

## Development Principles

Always:

- Follow existing architecture.
- Follow existing coding patterns.
- Reuse existing components.
- Keep code maintainable.
- Keep code scalable.
- Generate production-ready code.

Avoid:

- Overengineering.
- Duplicated code.
- Breaking existing conventions.

---

## Next.js Principles

Prefer:

- Server Components
- Server Actions
- Metadata API
- Route Handlers
- App Router patterns

Avoid:

- Unnecessary "use client"
- Deprecated APIs
- Legacy Pages Router patterns

---

## Data Fetching

Mandatory:

- Use @tanstack/react-query.
- Use useQuery for fetching.
- Use useMutation for mutations.
- Extract business logic into custom hooks.

Avoid:

- API calls inside UI components.
- Fetching with useEffect.
- Loading state management with useState.

---

## UI Principles

Design style:

- Premium SaaS
- Vercel inspired
- Linear inspired
- Stripe inspired

Always:

- Support responsive layouts.
- Support dark/light mode.
- Follow the existing design system.

Avoid:

- Inline styles.
- Massive components.
- Inconsistent spacing.

```

```
