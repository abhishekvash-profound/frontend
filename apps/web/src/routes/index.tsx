import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: App });

function App() {
    return (
        <div className="bg-profound-primary grid h-screen place-items-center px-8">
            <h1 className="text-2xl font-bold text-white">Profound</h1>
        </div>
    );
}
