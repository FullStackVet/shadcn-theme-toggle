import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function Home() {
  return (
    <div className="bg-background items-center justify-items-center min-h-screen">
      <ThemeToggle />
      <h1 className="font-header">Hello World</h1>
      <h1 className="font-body">Goodbye World...</h1>
    </div>
  );
}
