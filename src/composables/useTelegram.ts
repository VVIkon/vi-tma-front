import { onMounted, ref, computed } from 'vue';
import { useTmaStore } from '@/stores/tma';
import { initializeTma, getTelegramUser, isUserAuthorized, getAllInitData } from '@/utils/tma-init';

export const useTelegram = () => {
	const tmaStore = useTmaStore();
	const initialized = ref(false);

	const init = async () => {
		if (initialized.value) return;

		const success = await initializeTma();
		if (success) {
			initialized.value = true;
		}
	};

	onMounted(async () => {
		await init();
	});

	// Используем computed для реактивности
	const user = computed(() => getTelegramUser());
	const userId = computed(() => getTelegramUser()?.id);
	const isAuthorized = computed(() => isUserAuthorized());
	const initData = computed(() => getAllInitData());

	return {
		user,
		userId,
		isAuthorized,
		isInitialized: computed(() => tmaStore.isInitialized && initialized.value),
		initData,
		init,
	};
};
