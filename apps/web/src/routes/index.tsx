import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({ component: App });

function App() {
    return (
        <div className="grid h-screen place-items-center bg-white px-8">
            <div className="flex flex-col items-center gap-4">
                <h1 className="text-2xl font-bold">Profound</h1>
                <Button>Click Me</Button>
            </div>
        </div>
    );
}
