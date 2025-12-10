# Development Guidelines

## Styling & Components
- **Framework**: Tailwind CSS is the mandatory styling framework.
- **Component Library**: Use [ShadCN UI](https://ui.shadcn.com/) for all new UI components.
  - Do not create custom CSS classes unless absolutely necessary.
  - Use `npx shadcn@latest add [component]` to install new components.
  - Use `clsx` and `tailwind-merge` (via `cn()` utility) for class manipulation.

## Forms
- Use `react-hook-form` combined with `zod` for validation.
- Wrap forms in ShadCN `Form` components.

## Icons
- Use `lucide-react` (installed by default with ShadCN).
