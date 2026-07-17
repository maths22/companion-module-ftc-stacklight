import type ModuleInstance from './main.js'

export type ActionsSchema = {
	set_light_state: {
		options: {
			num: number
			state: string
		}
	}
	set_brightness: {
		options: {
			value: number
		}
	}
}

export function UpdateActions(self: ModuleInstance): void {
	self.setActionDefinitions({
		set_light_state: {
			name: 'Set Light State',
			options: [
				{
					id: 'num',
					type: 'dropdown',
					label: 'Light',
					default: 1,
					choices: [
						{ id: 1, label: 'Light 1' },
						{ id: 2, label: 'Light 2' },
						{ id: 3, label: 'Light 3' },
						{ id: 4, label: 'Light 4' },
					],
				},
				{
					id: 'state',
					type: 'dropdown',
					label: 'State',
					default: 'on',
					choices: [
						{ id: 'on', label: 'On' },
						{ id: 'blink', label: 'Blink' },
						{ id: 'off', label: 'Off' },
					],
				},
			],
			callback: async (event) => {
				const res = await fetch(`http://${self.config.host}/cmd`, {
					method: 'POST',
					body: JSON.stringify([{ action: 'set', pos: event.options.num, value: event.options.state }]),
				})
				if (res.status !== 200) {
					self.log('error', `Failed to set light state: ${res.status}`)
				}
			},
		},
		set_brightness: {
			name: 'Set Brightness',
			options: [
				{
					id: 'value',
					type: 'number',
					label: 'Value',
					default: 255,
					min: 0,
					max: 255,
				},
			],
			callback: async (event) => {
				const res = await fetch(`http://${self.config.host}/cmd`, {
					method: 'POST',
					body: JSON.stringify([{ action: 'brt', value: event.options.value }]),
				})
				if (res.status !== 200) {
					self.log('error', `Failed to set light state: ${res.status}`)
				}
				console.log(await res.json())
			},
		},
	})
}
