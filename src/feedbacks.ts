import { type CompanionOptionValues, type CompanionFeedbackSchema } from '@companion-module/base';
import type ModuleInstance from './main.js'

// Restore to real type if we add a feedback
export type FeedbacksSchema = Record<string, CompanionFeedbackSchema<CompanionOptionValues>>

// Would maybe be nice to plumb state as feedback instead of just variables
export function UpdateFeedbacks(_self: ModuleInstance): void {}
