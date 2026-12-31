// Entry point. Registration happens while this script loads, before Foundry's "init" hook, so the
// relics exist by the time the core module prepares the world.
import * as core from "/modules/the-first-relics/src/extension-api.js";
import { register, registerStatuses } from "../src/register.js";

register(core);
Hooks.once("setup", () => registerStatuses(CONFIG));
