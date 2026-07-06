import {
	Cloud,
	CloudDrizzle,
	CloudFog,
	CloudHail,
	CloudLightning,
	CloudRain,
	CloudSnow,
	CloudSun,
	type LucideProps,
	Moon,
	MoonIcon,
	Sun,
	Tornado,
	Wind,
} from "lucide-react";

import { WEATHER_CONDITIONS, type WeatherCondition } from "#/ha/types";

const WEATHER_ICONS = {
	sunny: Sun,
	"clear-night": Moon,
	cloudy: Cloud,
	partlycloudy: CloudSun,
	rainy: CloudRain,
	pouring: CloudDrizzle,
	snowy: CloudSnow,
	"snowy-rainy": CloudSnow,
	lightning: CloudLightning,
	"lightning-rainy": CloudLightning,
	fog: CloudFog,
	windy: Wind,
	"windy-variant": Wind,
	hail: CloudHail,
	exceptional: Tornado,
};

function WeatherIcon({
	condition,
	...props
}: LucideProps & { condition: WeatherCondition }) {
	switch (condition) {
		case WEATHER_CONDITIONS.ClearNight:
			return <span className="text-foreground">{<MoonIcon {...props} />}</span>;
		case WEATHER_CONDITIONS.Cloudy:
			return <span className="text-muted">{<Cloud {...props} />}</span>;
		case WEATHER_CONDITIONS.Exceptional:
			return <span className="text-foreground">{<Tornado {...props} />}</span>;
		case WEATHER_CONDITIONS.Fog:
			return <span className="text-muted">{<CloudFog {...props} />}</span>;
		case WEATHER_CONDITIONS.Hail:
			return <span className="text-info">{<CloudHail {...props} />}</span>;
		case WEATHER_CONDITIONS.Lightning:
			return <span className="text-warning">{<CloudLightning {...props} />}</span>;
		case WEATHER_CONDITIONS.LightningRainy:
			return <span className="text-warning">{<CloudLightning {...props} />}</span>;
		case WEATHER_CONDITIONS.PartlyCloudy:
			return <span className="text-warning">{<CloudSun {...props} />}</span>;
		case WEATHER_CONDITIONS.Pouring:
			return <span className="text-info">{<CloudRain {...props} />}</span>;
		case WEATHER_CONDITIONS.Rainy:
			return <span className="text-info">{<CloudRain {...props} />}</span>;
		case WEATHER_CONDITIONS.Snowy:
			return <span className="text-info">{<CloudSnow {...props} />}</span>;
		case WEATHER_CONDITIONS.SnowyRainy:
			return <span className="text-info">{<CloudSnow {...props} />}</span>;
		case WEATHER_CONDITIONS.Sunny:
			return <span className="text-warning">{<Sun {...props} />}</span>;
		case WEATHER_CONDITIONS.Windy:
			return <span className="text-success">{<Wind {...props} />}</span>;
		case WEATHER_CONDITIONS.WindyVariant:
			return <span className="text-success">{<Wind {...props} />}</span>;
	}
}

export { WeatherIcon };
