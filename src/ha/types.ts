export type HaEntityState = {
	entity_id: string;
	state: string;
	attributes: Record<string, unknown>;
	last_changed: string;
	last_updated: string;
};

export type LightEntity = HaEntityState & {
	entity_id: `light.${string}`;
	attributes: {
		friendly_name?: string;
		brightness?: number;
		rgb_color?: [number, number, number];
		color_temp_kelvin?: number;
		supported_color_modes?: string[];
		[key: string]: unknown;
	};
};
