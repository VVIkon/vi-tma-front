import { backButton, mainButton, viewport, themeParams, initData } from '@tma.js/sdk';
import { ref, onMounted, computed, watch } from 'vue';
import { init } from '@tma.js/sdk';

export const useTelegramComponents = () => {
	const isReady = ref(false);
	const isBackButtonVisible = ref(backButton.isVisible);
	const isMainButtonVisible = ref(mainButton.isVisible);
	const theme = ref(themeParams);

	const initTma = async () => {
		try {
			await init();
			isReady.value = true;
		} catch (error) {
			console.error('Failed to initialize TMA:', error);
		}
	};

	// Back Button methods
	const showBackButton = () => {
		backButton.show();
	};

	const hideBackButton = () => {
		backButton.hide();
	};

	const setBackButtonCallback = (callback: () => void) => {
		backButton.onClick(callback);
	};

	// Main Button methods
	const showMainButton = () => {
		mainButton.show();
	};

	const hideMainButton = () => {
		mainButton.hide();
	};

	const setMainButtonText = (text: string) => {
		mainButton.setText(text);
	};

	const setMainButtonCallback = (callback: () => void) => {
		mainButton.onClick(callback);
	};

	const enableMainButton = () => {
		mainButton.enable();
	};

	const disableMainButton = () => {
		mainButton.disable();
	};

	// Viewport methods
	const expandViewport = () => {
		viewport.expand();
	};

	const isViewportExpanded = computed(() => viewport.isExpanded);

	onMounted(async () => {
		await initTma();

		// В v3.x themeParams - это реактивный объект, не нужно подписываться на изменения
		// Просто используем themeParams напрямую
	});

	return {
		isReady,
		isBackButtonVisible: computed(() => backButton.isVisible),
		isMainButtonVisible: computed(() => mainButton.isVisible),
		theme: computed(() => themeParams),
		showBackButton,
		hideBackButton,
		setBackButtonCallback,
		showMainButton,
		hideMainButton,
		setMainButtonText,
		setMainButtonCallback,
		enableMainButton,
		disableMainButton,
		expandViewport,
		isViewportExpanded,
	};
};
