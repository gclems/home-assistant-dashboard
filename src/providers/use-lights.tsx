import { useMemo } from "react";

import { useHaStore } from "#/ha/ha-store";
import type { HaEntityState, LightEntity } from "#/ha/types";

function isLightEntity(entity: HaEntityState): entity is LightEntity {
	return entity.entity_id.startsWith("light.");
}

export type LightViewModel = {
	id: string;
	name: string;
	isOn: boolean;
	brightness: number | null;
	color: [number, number, number] | null;
	raw: LightEntity;
	type: LightType;
};

export type LightType = "single" | "group";

export function useLights(): LightViewModel[] {
	const entities = useHaStore((state) => state.entities);

	return useMemo(
		() =>
			Object.values(entities)
				.filter(isLightEntity)
				.map((entity) => ({
					id: entity.entity_id,
					name: entity.attributes.friendly_name ?? entity.entity_id,
					isOn: entity.state === "on",
					brightness: entity.attributes.brightness
						? Math.round(((entity.attributes.brightness as number) / 255) * 100)
						: null,
					color: entity.attributes.rgb_color ?? null,
					raw: entity,
					type: Array.isArray(entity.attributes.lights) ? "group" : "single",
				})),
		[entities],
	);
}
