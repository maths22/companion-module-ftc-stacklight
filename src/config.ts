import { Regex, type SomeCompanionConfigField } from '@companion-module/base'

export type ModuleConfig = {
	host: string
}

export function GetConfigFields(): SomeCompanionConfigField[] {
	return [
		{
			// TODO debug bonjourdevice
			type: 'textinput',
			id: 'host',
			label: 'Target IP',
			width: 8,
			regex: Regex.IP,
		},
	]
}
