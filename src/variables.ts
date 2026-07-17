import type ModuleInstance from './main.js'

export type VariablesSchema = {
	light1: string
	light2: string
	light3: string
	light4: string
	brightness: string
}

export function UpdateVariableDefinitions(self: ModuleInstance): void {
	self.setVariableDefinitions({
		light1: { name: 'Light 1 state' },
		light2: { name: 'Light 2 state' },
		light3: { name: 'Light 3 state' },
		light4: { name: 'Light 4 state' },
		brightness: { name: 'Brightness state (0-255)' },
	})
}
