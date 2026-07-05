import {
	faBoltLightning,
	faLightbulb,
	faLock,
	faTemperatureHalf,
	faWind,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, cn } from "shanty-ui";

import { useLights } from "#/providers/use-lights";

function TopBar() {
	return (
		<div className="flex items-center gap-x-6 px-8 py-2">
			<Panel
				icon={<FontAwesomeIcon icon={faTemperatureHalf} />}
				iconClassName="text-info"
				value="24.2°"
				description="Salon"
			/>
			<Panel
				icon={<FontAwesomeIcon icon={faBoltLightning} />}
				iconClassName="text-warning"
				value="412 W"
				description="Conso instantanée"
			/>
			<LightsPanel />
			<Panel
				icon={<FontAwesomeIcon icon={faLock} />}
				iconClassName="text-foreground"
				value="Verrouillée"
				description="Porte d'entrée"
			/>
			<Panel
				icon={<FontAwesomeIcon icon={faWind} />}
				iconClassName="text-info"
				value="Auto"
				description="Clim. 23.0°"
			/>
		</div>
	);
}

function Panel({
	icon,
	iconClassName,
	value,
	description,
}: {
	icon: React.ReactNode;
	iconClassName?: string;
	value: string;
	description: string;
}) {
	return (
		<Card>
			<Card.Body>
				<div className="flex items-center gap-x-2">
					<div className={cn("text-xl", iconClassName)}>{icon}</div>
					<div className="">
						<div className="font-semibold text-xl">{value}</div>
						<div className="text-xs">{description}</div>
					</div>
				</div>
			</Card.Body>
		</Card>
	);
}

function LightsPanel() {
	const lightGroups = useLights()?.filter(
		(light) => light.type === "group" && light.isOn,
	);

	return (
		<Panel
			icon={<FontAwesomeIcon icon={faLightbulb} />}
			iconClassName="text-warning"
			value={lightGroups?.length.toString() || "0"}
			description="Lumières allumées"
		/>
	);
}

export { TopBar };
