import { createProductWorker } from './product-worker.mjs';
import { linuxBlueprint } from './core.mjs';
const example = {"workload": "Run an untrusted build script for 10 minutes", "provider": "self-hosted", "max_budget_usd": "0.25", "needs_network": false, "needs_persistence": false, "needs_ssh": false};
export default createProductWorker({ operationId: 'plan_ephemeral_linux', name: 'Ephemeral Linux Blueprint', path: '/v1/blueprint', description: "Produce a teardown-first blueprint for a disposable Linux task environment from workload, persistence, access and cost constraints.", price: '0.04', example, schema: {type:'object',additionalProperties:true}, run: linuxBlueprint, privacy: "The planner produces configuration guidance only; it provisions no host and stores no secrets." });
