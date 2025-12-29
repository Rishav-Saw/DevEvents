## shadcn/ui Field Components + React Hook Form + Zod v4

shadcn/ui provides unstyled-but-opinionated components (e.g., `Form`, `FormField`, `Input`) that pair well with React Hook Form and Zod. Zod v4 focuses on performance and better schema metadata, which you can exploit for form generation and validation.[2][8][9][10]

### Design Goals

- **Single source of truth**: Zod schema defines the runtime validation and the TypeScript types.  
- **Declarative forms**: React Hook Form manages form state; shadcn/ui renders accessible UI components.  
- **Schema‑driven UI**: attach metadata to Zod schemas to drive shadcn field configuration where needed (especially as Zod v4 improves metadata).[2]

### Base Setup

Install dependencies (versions are illustrative; pin them in your project):

```bash
npm install react-hook-form @hookform/resolvers zod shadcn-ui # plus shadcn components
```

Define a Zod schema:

```ts
// lib/schemas/user.ts
import { z } from "zod";

export const userSchema = z.object({
  username: z
    .string()
    .min(3, { message: "Username must be at least 3 characters" })
    .max(20),
  email: z.email({ message: "Enter a valid email address" }),
  bio: z.string().max(160).optional(),
  marketingOptIn: z.boolean().default(false),
});

export type UserFormValues = z.infer<typeof userSchema>;
```

Set up React Hook Form with Zod:

```tsx
// app/profile/UserForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { userSchema, type UserFormValues } from "@/lib/schemas/user";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export function UserForm() {
  const form = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      username: "",
      email: "",
      bio: "",
      marketingOptIn: false,
    },
    mode: "onBlur",
  });

  async function onSubmit(values: UserFormValues) {
    // safe, validated values
    await fetch("/api/profile", {
      method: "POST",
      body: JSON.stringify(values),
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="your-handle" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="you@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us something about yourself"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="marketingOptIn"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>Receive marketing emails</FormLabel>
              </div>
            </FormItem>
          )}
        />

        <Button type="submit">Save</Button>
      </form>
    </Form>
  );
}
```

This layout mirrors the shadcn/ui official form docs while swapping in Zod as the validation layer.[8][11][10]

### Why the Zod + RHF + shadcn pattern is favored

- **Type safety**: `UserFormValues` is inferred from the Zod schema, so form fields and submit handlers stay consistent.[11][12]
- **Runtime guarantees**: Zod runs on client or server, ensuring data is correct when it reaches your backend.  
- **Performance**: Zod v4 focuses on faster parsing and smaller bundle size, offsetting the runtime validation cost in large apps.[9][13][2]
- **Metadata**: Zod v4’s metadata and JSON Schema export make it easier to generate forms or sync validation across services.[14][9][2]

### Do’s

- Use Zod schemas as **the** source of truth for validation and types.  
- Put forms in `"use client"` components; keep schemas and submit handlers reusable (client + server).  
- Use `mode: "onBlur"` or `onChange` selectively depending on UX; avoid validating on every keystroke for heavy schemas.[11]
- Extract reusable shadcn field wrappers for repeated patterns (e.g., `TextField`, `SelectField`) to avoid boilerplate.

### Don’ts

- Don’t duplicate validation rules in React Hook Form `rules` and in Zod; pick Zod as the single point of truth.[15][11]
- Don’t mix uncontrolled and controlled patterns arbitrarily; when using shadcn + RHF, follow the recommended `FormField` patterns for each component (e.g., `Checkbox` uses `checked`/`onCheckedChange`).[16][8]
- Don’t put heavy async logic directly inside the render function; keep side effects in submit handlers or React Query/RTK Query hooks.

***