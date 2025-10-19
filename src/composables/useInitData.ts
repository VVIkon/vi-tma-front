import { initData, themeParams } from '@tma.js/sdk';
import { ref, onMounted, computed } from 'vue';
import { init } from '@tma.js/sdk';

export const useInitData = () => {
	const isReady = ref(false);

	const initTma = async () => {
		try {
			await init();
			isReady.value = true;
		} catch (error) {
			console.error('Failed to initialize TMA:', error);
		}
	};

	// Computed свойства для реактивного доступа к данным
	const user = computed(() => initData?.user?.() || null);
	const rawData = computed(() => initData?.raw?.() || null);
	const authDate = computed(() => initData?.authDate?.() || null);
	const hash = computed(() => initData?.hash?.() || null);

	// themeParams в v3.x - это уже реактивный объект
	const theme = computed(() => themeParams);

	onMounted(async () => {
		await initTma();
	});

	return {
		isReady,
		user,
		rawData,
		authDate,
		hash,
		theme,
		isAuthorized: computed(() => !!user.value),
	};
};
