<template>
	<div class="message-sender">
		<div v-if="!initData.isReady" class="loading">Initializing Telegram Mini App...</div>

		<div v-else>
			<div class="input-group">
				<input
					v-model="messageText"
					type="text"
					placeholder="Type your message..."
					:disabled="messagesStore.isLoading || !initData.isAuthorized"
					@keyup.enter="sendMessage"
					class="message-input"
					:style="inputStyles"
				/>
				<button
					@click="sendMessage"
					:disabled="!messageText || messagesStore.isLoading || !initData.isAuthorized"
					class="send-button"
					:style="buttonStyles"
				>
					{{ messagesStore.isLoading ? 'Sending...' : 'Send' }}
				</button>
			</div>

			<div v-if="!initData.isAuthorized" class="warning-message">
				⚠️ Please open this app in Telegram to send messages
			</div>

			<div v-if="messagesStore.error" class="error-message">
				{{ messagesStore.error }}
			</div>

			<div v-if="lastSentMessage" class="success-message">✅ Message sent successfully!</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useMessagesStore } from '@/stores/messages';
import { useInitData } from '@/composables/useInitData';

const initData = useInitData();
const messagesStore = useMessagesStore();

const messageText = ref('');
const lastSentMessage = ref(false);

// Правильное использование - получаем значение из computed ref
const inputStyles = computed(() => {
	const theme = initData.theme.value; // ← .value для получения значения
	return {
		background: theme.secondaryBgColor || '#f0f0f0',
		color: theme.textColor || '#000000',
		borderColor: theme.hintColor || '#cccccc',
	};
});

const buttonStyles = computed(() => {
	const theme = initData.theme.value; // ← .value для получения значения
	return {
		background: theme.buttonColor || '#2481cc',
		color: theme.buttonTextColor || '#ffffff',
	};
});

const sendMessage = async () => {
	if (!messageText.value.trim() || !initData.isAuthorized) return;

	try {
		await messagesStore.sendMessage(messageText.value);
		lastSentMessage.value = true;
		messageText.value = '';

		setTimeout(() => {
			lastSentMessage.value = false;
		}, 3000);
	} catch (error) {
		console.error('Failed to send message:', error);
	}
};
</script>

<style scoped>
.loading {
	text-align: center;
	padding: 20px;
	color: var(--tg-theme-hint-color, #999999);
}

.warning-message {
	color: #ff9500;
	font-size: 14px;
	margin-bottom: 12px;
	padding: 8px;
	background: rgba(255, 149, 0, 0.1);
	border-radius: 6px;
}

.error-message {
	color: #ff3b30;
	font-size: 14px;
	margin-top: 8px;
}

.success-message {
	color: #34c759;
	font-size: 14px;
	margin-top: 8px;
}

.input-group {
	display: flex;
	gap: 8px;
	margin-bottom: 12px;
}

.message-input {
	flex: 1;
	padding: 12px;
	border: 1px solid;
	border-radius: 8px;
	font-size: 14px;
	transition: all 0.3s ease;
}

.message-input:focus {
	outline: none;
	border-color: var(--tg-theme-link-color, #2481cc);
}

.send-button {
	padding: 12px 20px;
	border: none;
	border-radius: 8px;
	cursor: pointer;
	font-size: 14px;
	font-weight: 500;
	transition: all 0.3s ease;
}

.send-button:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}
</style>
