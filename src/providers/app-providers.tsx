import { useEffect } from "react";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ShantyRoot } from "shanty-ui/components/shanty-root.js";

import { initHomeAssistantWebSocket } from "#/ha/ha-websocket-client";

export function AppProviders({ children }: { children: React.ReactNode }) {
	const queryClient = new QueryClient({
		defaultOptions: {
			queries: {
				retry: 0,
				refetchOnWindowFocus: false,
				gcTime: 0,
				staleTime: 0,
				// cacheTime: 0,
			},
		},
	});

	useEffect(() => {
		let socket: WebSocket | null = null;

		initHomeAssistantWebSocket().then((ws) => {
			socket = ws;
		});

		return () => {
			socket?.close();
		};
	}, []);

	return (
		<QueryClientProvider client={queryClient}>
			<ShantyRoot toast tooltip sidebar>
				{children}
			</ShantyRoot>
		</QueryClientProvider>
	);
}
