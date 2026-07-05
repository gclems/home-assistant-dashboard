import qs from "qs";
import { joinURL } from "ufo";

const HA_URL = import.meta.env.VITE_HA_URL;
const HA_TOKEN = import.meta.env.VITE_HA_TOKEN;

const formatUrlForRequest = (
	path: string,
	queryParams: Record<string, string> | undefined = undefined,
) => {
	let fullUrl = joinURL(HA_URL, "api", path);

	if (queryParams) {
		fullUrl += `?${qs.stringify(queryParams, { encode: false })}`;
	}

	return fullUrl;
};

async function haFetch<T>(
	method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH" = "GET",
	path: string,
	queryParams?: Record<string, string>,
	body?: Record<string, unknown>,
): Promise<T> {
	const response = await fetch(formatUrlForRequest(path, queryParams), {
		method,
		headers: {
			Authorization: `Bearer ${HA_TOKEN}`,
			"Content-Type": "application/json",
		},
		body: body ? JSON.stringify(body) : undefined,
	});

	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}

	return response.json();
}

export async function haGet<T>(
	path: string,
	queryParams?: Record<string, string>,
): Promise<T> {
	return haFetch<T>("GET", path, queryParams);
}

export async function callHaService(
	domain: string,
	service: string,
	data: Record<string, unknown> = {},
) {
	return haFetch("POST", `services/${domain}/${service}`, undefined, data);
}
