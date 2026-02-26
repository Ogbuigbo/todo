import { TodoProvider } from "@/context/TodoContext";
import { TodoApp } from "@/components/TodoApp";

export default function Home() {
  return (
    <TodoProvider>
      <TodoApp />
    </TodoProvider>
  );
}
