import { TanStackDevtools } from "@tanstack/react-devtools";
import { Outlet, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import "../styles.css";

import { AppSidebar } from "#/components/app-sidebar";
import { TopBar } from "#/components/top-bar";
import { AppProviders } from "#/providers/app-providers";

export const Route = createRootRoute({
	component: RootComponent,
});

function RootComponent() {
	return (
		<>
			<AppProviders>
				<AppSidebar />
				<main className="h-screen max-h-screen min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
					<TopBar />
					<div className="flex-1 overflow-y-auto pb-8 pt-4 px-4">
						<Outlet />
					</div>
				</main>
			</AppProviders>
			<TanStackDevtools
				config={{
					position: "bottom-right",
				}}
				plugins={[
					{
						name: "TanStack Router",
						render: <TanStackRouterDevtoolsPanel />,
					},
				]}
			/>
		</>
	);
}
