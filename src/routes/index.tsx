import { createFileRoute } from "@tanstack/react-router";

import { DashboardLightsCard } from "#/components/dashboard-lights-card";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return <DashboardLightsCard />;
}
