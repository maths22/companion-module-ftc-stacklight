import { InstanceBase, InstanceStatus, type SomeCompanionConfigField } from '@companion-module/base'
import { GetConfigFields, type ModuleConfig } from './config.js'
import { UpdateVariableDefinitions, type VariablesSchema } from './variables.js'
import { UpgradeScripts } from './upgrades.js'
import { UpdateActions, type ActionsSchema } from './actions.js'
import { UpdateFeedbacks } from './feedbacks.js'
import { UpdatePresets } from './presets.js'

export type ModuleSchema = {
	config: ModuleConfig
	secrets: undefined
	actions: ActionsSchema
	feedbacks: {}
	variables: VariablesSchema
}

export { UpgradeScripts }

export default class ModuleInstance extends InstanceBase<ModuleSchema> {
	config!: ModuleConfig // Setup in init()
	refreshInterval: NodeJS.Timeout | undefined

	constructor(internal: unknown) {
		super(internal)
	}

	async init(config: ModuleConfig): Promise<void> {
		this.config = config

		await this.configUpdated(config)

		this.updateActions() // export actions
		this.updateFeedbacks() // export feedbacks
		this.updatePresets() // export Presets
		this.updateVariableDefinitions() // export variable definitions
	}
	// When module gets deleted
	async destroy(): Promise<void> {
		this.log('debug', 'destroy')
	}

	async configUpdated(config: ModuleConfig): Promise<void> {
		const res = await fetch(`http://${this.config.host}/cmd`, {
			method: 'POST',
			body: JSON.stringify([{ action: 'ping' }]),
		})
		if (res.status === 200) {
			this.updateStatus(InstanceStatus.Ok)
		} else {
			this.updateStatus(InstanceStatus.ConnectionFailure, `Ping failed with status ${res.status}`)
			return
		}
		this.config = config

		if (this.refreshInterval) {
			clearInterval(this.refreshInterval)
			this.refreshInterval = undefined
		}
		this.refreshInterval = setInterval(() => {
			this.refreshState().catch((err) => this.log('error', `Failed to refresh state: ${err}`))
		}, 1000)
		await this.refreshState()
	}

	async refreshState(): Promise<void> {
		const res = await fetch(`http://${this.config.host}/cmd`, {
			method: 'POST',
			body: JSON.stringify([{ action: 'dbg' }]),
		})
		const allData = (await res.json()) as Record<string, number>[]
		const data = allData[0]
		this.setVariableValues({
			light1: data.light0.toString(),
			light2: data.light1.toString(),
			light3: data.light2.toString(),
			light4: data.light3.toString(),
			brightness: data.brightness.toString(),
		})
	}

	// Return config fields for web config
	getConfigFields(): SomeCompanionConfigField[] {
		return GetConfigFields()
	}

	updateActions(): void {
		UpdateActions(this)
	}

	updateFeedbacks(): void {
		UpdateFeedbacks(this)
	}

	updatePresets(): void {
		UpdatePresets(this)
	}

	updateVariableDefinitions(): void {
		UpdateVariableDefinitions(this)
	}
}
