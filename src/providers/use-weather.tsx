import { useMemo } from "react";

import { useHaStore } from "#/ha/ha-store";
import type { HaEntityState, LightEntity, WeatherCondition } from "#/ha/types";

function isWeatherEntity(entity: HaEntityState): entity is LightEntity {
	return entity.entity_id.startsWith("weather.forecast_");
}

export type WeatherViewModel = {
	id: string;
	condition: WeatherCondition;
	cloudCoverage: number;
	cloud_coverage: number;
	dew_point: number;
	friendly_name: string;
	humidity: number;
	precipitation_unit: string;
	pressure: number;
	pressure_unit: string;
	supported_features: number;
	temperature: number;
	temperature_unit: string;
	uv_index: number;
	visibility_unit: string;
	wind_bearing: number;
	wind_speed: number;
	wind_speed_unit: string;
	raw: LightEntity;
};

export type WeatherType = "single" | "group";

export function useWeather(): WeatherViewModel {
	const entities = useHaStore((state) => state.entities);

	console.log("all entities", entities);

	return useMemo(
		() =>
			Object.values(entities)
				.filter(isWeatherEntity)
				.map((entity) => ({
					id: entity.entity_id,
					condition: entity.state as WeatherCondition,
					cloudCoverage: entity.attributes.cloud_coverage as number,
					cloud_coverage: entity.attributes.cloud_coverage as number,
					dew_point: entity.attributes.dew_point as number,
					friendly_name: entity.attributes.friendly_name as string,
					humidity: entity.attributes.humidity as number,
					precipitation_unit: entity.attributes.precipitation_unit as string,
					pressure: entity.attributes.pressure as number,
					pressure_unit: entity.attributes.pressure_unit as string,
					supported_features: entity.attributes.supported_features as number,
					temperature: entity.attributes.temperature as number,
					temperature_unit: entity.attributes.temperature_unit as string,
					uv_index: entity.attributes.uv_index as number,
					visibility_unit: entity.attributes.visibility_unit as string,
					wind_bearing: entity.attributes.wind_bearing as number,
					wind_speed: entity.attributes.wind_speed as number,
					wind_speed_unit: entity.attributes.wind_speed_unit as string,
					raw: entity,
				}))[0],
		[entities],
	);
}
