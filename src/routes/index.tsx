import { createFileRoute } from "@tanstack/react-router";

import { DashboardLightsCard } from "#/components/dashboard-lights-card";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
	return (
		<div>
			<DashboardLightsCard />
			{/* <Card>
				<Card.Body>
					<div className="grid grid-cols-3 gap-4">
						{Object.values(WEATHER_CONDITIONS).map((condition) => (
							<div key={condition}>
								<WeatherIcon condition={condition} />
								&nbsp;{condition}
							</div>
						))}
					</div>
				</Card.Body>
			</Card> */}
		</div>
	);
}
