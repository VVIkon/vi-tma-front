import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { init, backButton, viewport, initData, mainButton, themeParams } from '@tma.js/sdk';
import { getTelegramUser, getInitDataForBackend } from '@/utils/tma-init';

interface TelegramUser {
	id: number;
	first_name: string;
	last_name?: string;
	username?: string;
	language_code?: string;
	is_premium?: boolean;
}

export const useTmaStore = defineStore('tma', () => {
	const user = ref<TelegramUser | null>(null);
	const isInitialized = ref(false);

	const initTma = async () => {
		try {
			// Инициализация TMA SDK
			await init();

			// Получаем данные пользователя через утилиту
			user.value = getTelegramUser();

			// Настройка back button
			backButton.show();
			backButton.onClick(() => {
				window.history.back();
			});

			// Настройка viewport
			viewport.expand();

			// Настройка main button
			mainButton.setText('Send Message');
			mainButton.enable();
			mainButton.show();
			mainButton.onClick(() => {
				console.log('Main button clicked');
			});

			isInitialized.value = true;
			console.log('TMA initialized successfully');
		} catch (error) {
			console.error('TMA initialization failed:', error);
		}
	};

	const userId = computed(() => user.value?.id);
	const isAuthorized = computed(() => !!user.value);
	const currentTheme = computed(() => themeParams);
	const rawInitData = computed(() => getInitDataForBackend());

	return {
		user,
		userId,
		isInitialized,
		isAuthorized,
		currentTheme,
		rawInitData,
		init: initTma,
	};
});
