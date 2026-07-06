import { Fragment } from "react";

import { faLightbulb as farLightbulb } from "@fortawesome/free-regular-svg-icons";
import { faLightbulb, faPowerOff } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { AnimatePresence, motion } from "motion/react";
import { Button, Card, Separator } from "shanty-ui";

import { callHaService } from "#/ha/ha-client";
import { useHaStore } from "#/ha/ha-store";
import { useLights } from "#/providers/use-lights";

function DashboardLightsCard() {
	const lightGroups = useLights()?.filter((light) => light.type === "group");

	async function toggleLight(entityId: string) {
		const store = useHaStore.getState();

		store.markEntityAsPending(entityId);

		try {
			await callHaService("light", "toggle", { entity_id: entityId });
		} catch (error) {
			store.clearEntityPending(entityId);
			throw error;
		}
	}

	async function turnOffAllLights() {
		const lightEntityIds: string[] = [];

		lightGroups.forEach((group) => {
			if (group.isOn) {
				lightEntityIds.push(group.id);
			}
		});

		useHaStore.getState().markEntityAsPending(lightEntityIds);

		try {
			await callHaService("light", "turn_off", { entity_id: lightEntityIds });
		} catch (error) {
			useHaStore.getState().clearEntityPending(lightEntityIds);

			throw error;
		}
	}

	const isPending = (lightId: string) =>
		useHaStore.getState().pendingEntityIds.has(lightId);

	return (
		<Card className="max-w-2xs">
			<Card.Header
				title={
					<div className="flex items-center gap-2">
						<FontAwesomeIcon icon={faLightbulb} />
						Éclairage
					</div>
				}
			/>
			<Card.Body>
				<ul className="space-y-4 p-0">
					{lightGroups.map((group, index) => {
						const pending = isPending(group.id);

						return (
							<Fragment key={group.id}>
								{index > 0 && <Separator />}
								<li key={group.id}>
									<button
										type="button"
										onClick={() => {
											if (!pending) {
												toggleLight(group.id);
											}
										}}
										className="flex items-center gap-x-2 w-full justify-start text-left cursor-pointer hover:bg-accent px-4 py-0.5 rounded-sm"
									>
										<div className="flex-1">
											<div className="font-semibold">{group.name}</div>
											<div className="text-xs overflow-hidden">
												<AnimatePresence mode="popLayout" initial={false}>
													<motion.span
														key={pending ? "pending" : group.isOn ? "on" : "off"}
														className="block"
														initial={{ y: "100%", opacity: 0 }}
														animate={{ y: 0, opacity: 1 }}
														exit={{ y: "-100%", opacity: 0 }}
														transition={{ duration: 0.15 }}
													>
														{pending
															? "changement en cours"
															: group.isOn
																? "allumée"
																: "éteinte"}
													</motion.span>
												</AnimatePresence>
											</div>
										</div>
										<div className="w-8 text-center text-xl">
											{group.isOn && (
												<div
													style={{
														color: group.color ? `rgb(${group.color.join(",")})` : "yellow",
													}}
												>
													<FontAwesomeIcon icon={faLightbulb} />
												</div>
											)}
											{!group.isOn && (
												<div className="text-muted">
													<FontAwesomeIcon icon={farLightbulb} />
												</div>
											)}
											<div className="text-xs">
												{group.isOn && <>{group.brightness}%</>}
												{!group.isOn && <span className="text-transparent">0%</span>}
											</div>
										</div>
									</button>
								</li>
							</Fragment>
						);
					})}
				</ul>
			</Card.Body>
			<Card.Footer>
				<Button
					variant="light"
					color="destructive"
					className="w-full text-right"
					onClick={turnOffAllLights}
				>
					Tout éteindre&nbsp;
					<FontAwesomeIcon icon={faPowerOff} />
				</Button>
			</Card.Footer>
		</Card>
	);
}

export { DashboardLightsCard };
