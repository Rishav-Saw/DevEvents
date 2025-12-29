## Next.js (App Router) + React + Tailwind – Dynamic Forms, Do’s & Don’ts

Most current best practices come from the Next.js App Router docs (13+), React 18 concurrent features, and Tailwind 3.x utility‑first styling. These still apply as newer major versions land.[3][4]

### Goals & Design Principles

- **Server-first**: data fetching and mutations should happen on the server when possible, using Server Components and/​or Server Actions.[5][3]
- **Client only where needed**: form state, interactive components, and browser APIs live in `"use client"` components, kept small and focused.[3]
- **Utility‑first styling**: Tailwind utilities (plus extracted components) for consistent, responsive UI; avoid complex global CSS.[4]

### Do’s

- **Use App Router and segment your UI**

  - Use `app/` directory with route segments and layout nesting for clean structure.[3]
  - Keep data fetching in server components or route handlers, and pass parsed data as props to client form components.

  ```tsx
  // app/forms/[id]/page.tsx
  import DynamicForm from "@/components/DynamicForm";
  import type { FormConfig } from "@/types/form";

  async function getForm(id: string): Promise<FormConfig> {
    const res = await fetch(`${process.env.API_URL}/forms/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to load form");
    return res.json();
  }

  export default async function FormPage({ params }: { params: { id: string } }) {
    const form = await getForm(params.id);
    return <DynamicForm form={form} />;
  }
  ```

- **Use Server Actions (or API routes) for mutations where appropriate**

  - For simple forms, use Server Actions directly in the route, so your validation and DB write stay on the server.[3]

  ```tsx
  // app/contact/page.tsx
  import { revalidatePath } from "next/cache";

  async function submitContact(formData: FormData) {
    "use server";
    const email = formData.get("email");
    // validate & write to DB
    revalidatePath("/contact");
  }

  export default function ContactPage() {
    return (
      <form action={submitContact} className="space-y-4">
        <input
          className="border p-2 w-full"
          type="email"
          name="email"
          required
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    );
  }
  ```

- **Co-locate Tailwind styles with components**

  - Use Tailwind utility classes; extract frequently reused patterns into components (e.g., `Button`, `Input`, `Card`) rather than global CSS.[4]
  - Use `@layer components` for rare custom classes; keep `@layer base` minimal.

- **Enable strict mode and TypeScript everywhere**

  - Turn on `reactStrictMode` and TypeScript strict flags to catch concurrent rendering issues early.[4]
  - Define shared types (`FormField`, `FormConfig`) in a single place and reuse across backend + frontend.

- **Prefer streaming & Suspense for progressive loading**

  - Use `Suspense` boundaries when doing slow data‑fetching in server components; avoid blocking the entire page on one slow call.[3]

### Don’ts

- **Don’t put everything in one giant client component**

  - Avoid fetching data in big `useEffect` blocks and holding heavy state client‑side; you then lose server rendering & caching benefits.[3]

- **Don’t mix routing paradigms**

  - Avoid combining `pages/` routing with `app/` for new codebases; App Router is the long‑term path.[3]

- **Don’t fight Tailwind**

  - Avoid long bespoke CSS files for one component; use Tailwind classes and variants instead.[4]
  - Avoid deeply nested CSS selectors; they are brittle compared to explicit utility classes.

- **Don’t over‑cache or under‑cache**

  - Don’t use `fetch` defaults blindly; in forms, often `cache: "no-store"` is better for fresh schemas.[3]
  - Don’t fetch on the client what the server component already knows.

---