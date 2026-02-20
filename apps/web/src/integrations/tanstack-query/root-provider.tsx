import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export function getContext() {
    const queryClient = new QueryClient();
    return {
        queryClient,
    };
}

export default function TanStackQueryProvider({
    queryClient,
    children,
}: {
    queryClient: QueryClient;
    children: React.ReactNode;
}) {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}
