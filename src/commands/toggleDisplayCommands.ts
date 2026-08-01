import { Notice } from "obsidian";
import type MandarinHelperPlugin from "../main";

export function registerToggleDisplayCommands(plugin: MandarinHelperPlugin): void {
	plugin.addCommand({
		id: "toggle-display-pinyin",
		name: "Toggle display pinyin",
		callback: async () => {
			const nextValue = !plugin.settings.displayPinyin;
			await plugin.updateSettings({ displayPinyin: nextValue });
			new Notice(`Display pinyin ${nextValue ? "enabled" : "disabled"}.`);
		},
	});

	plugin.addCommand({
		id: "toggle-colorize-by-tone",
		name: "Toggle colorize by tone",
		callback: async () => {
			const nextValue = !plugin.settings.colorizeByTone;
			await plugin.updateSettings({ colorizeByTone: nextValue });
			new Notice(`Colorize by tone ${nextValue ? "enabled" : "disabled"}.`);
		},
	});
}