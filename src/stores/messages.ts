import { defineStore } from 'pinia';
import { ref } from 'vue';
import { useTmaStore } from './tma';
import { getAuthHeaders, isUserAuthorized, getTelegramUser } from '@/utils/tma-init';

export interface Message {
	userId: number;
	textMessage: string;
	sendData: Date;
}

export const useMessagesStore = defineStore('messages', () => {
	const tmaStore = useTmaStore();
	const isLoading = ref(false);
	const error = ref<string | null>(null);

	const sendMessage = async (textMessage: string) => {
		// Проверяем авторизацию через утилиту
		if (!isUserAuthorized()) {
			throw new Error('User not authorized');
		}

		const user = getTelegramUser();
		if (!user) {
			throw new Error('User data not available');
		}

		isLoading.value = true;
		error.value = null;

		try {
			const message: Message = {
				userId: user.id,
				textMessage,
				sendData: new Date(),
			};

			const response = await fetch('/api/messages/send', {
				method: 'POST',
				headers: getAuthHeaders(),
				body: JSON.stringify(message),
			});

			if (!response.ok) {
				if (response.status === 401) {
					throw new Error('Authentication failed');
				}
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			return await response.json();
		} catch (err) {
			error.value = err instanceof Error ? err.message : 'Unknown error';
			throw err;
		} finally {
			isLoading.value = false;
		}
	};

	return {
		isLoading,
		error,
		sendMessage,
	};
});
