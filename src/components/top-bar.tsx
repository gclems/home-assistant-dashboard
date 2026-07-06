import {
	faBoltLightning,
	faDoorOpen,
	faLightbulb,
	faLock,
	faTemperatureHalf,
	faWind,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, cn } from "shanty-ui";

import { useLights } from "#/providers/use-lights";
import { useWeather } from "#/providers/use-weather";

import { RollingNumber } from "./rolling-number";
import { WeatherIcon } from "./weather-icon";

function TopBar() {
	return (
		<div className="grid sm:grid-cols-3 lg:grid-cols-6 gap-2 overflow-hidden px-8 py-2">
			<Panel
				icon={<FontAwesomeIcon icon={faTemperatureHalf} />}
				iconClassName="text-info"
				value="-°"
			/>
			<Panel
				icon={<FontAwesomeIcon icon={faBoltLightning} />}
				iconClassName="text-warning"
				value="- W"
			/>
			<LightsPanel />
			<Panel
				icon={<FontAwesomeIcon icon={faDoorOpen} />}
				iconClassName="text-foreground"
				value={<FontAwesomeIcon icon={faLock} />}
			/>
			<Panel
				icon={<FontAwesomeIcon icon={faWind} />}
				iconClassName="text-info"
				value="Auto"
			/>
			<WeatherPanel />
		</div>
	);
}

function Panel({
	icon,
	iconClassName,
	value,
}: {
	icon: React.ReactNode;
	iconClassName?: string;
	value: React.ReactNode;
}) {
	return (
		<Card className="w-fit shrink">
			<Card.Body>
				<div className="flex min-w-0 items-center gap-x-2">
					<div className={cn("text-3xl shrink-0", iconClassName)}>{icon}</div>
					<div className="min-w-0">
						<div className="truncate whitespace-nowrap font-semibold text-xl">
							{value}
						</div>
					</div>
				</div>
			</Card.Body>
		</Card>
	);
}

function LightsPanel() {
	const activeLights = useLights().filter(
		(light) => light.type !== "group" && light.isOn,
	);

	return (
		<Panel
			icon={<FontAwesomeIcon icon={faLightbulb} />}
			iconClassName="text-warning"
			value={<RollingNumber value={activeLights.length} />}
		/>
	);
}

function WeatherPanel() {
	const weather = useWeather();
	// console.log("weather", weather);

	return (
		<Panel
			icon={
				<WeatherIcon condition={weather?.condition ?? "sunny"} size="1.875rem" />
			}
			value={`${weather?.temperature ?? "-"}${weather?.temperature_unit ?? ""}`}
		/>
	);
}

export { TopBar };
