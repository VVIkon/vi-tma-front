import { init, initData } from '@tma.js/sdk';

/**
 * Инициализирует TMA SDK
 */
export const initializeTma = async (): Promise<boolean> => {
	try {
		await init();
		return true;
	} catch (error) {
		console.error('Error initializing TMA:', error);
		return false;
	}
};

/**
 * Получает init data для передачи на бэкенд
 */
export const getInitDataForBackend = (): string | null => {
	// initData.raw - это computed свойство, нужно вызвать как функцию
	return initData?.raw?.() || null;
};

/**
 * Получает объект пользователя
 */
export const getTelegramUser = () => {
	// initData.user - тоже computed свойство
	return initData?.user?.() || null;
};

/**
 * Проверяет, авторизован ли пользователь
 */
export const isUserAuthorized = (): boolean => {
	return !!getTelegramUser();
};

/**
 * Получает auth date
 */
export const getAuthDate = (): Date | null => {
	const authDate = initData?.authDate?.();
	return authDate ? new Date(authDate * 1000) : null;
};

/**
 * Получает hash
 */
export const getHash = (): string | null => {
	return initData?.hash?.() || null;
};

/**
 * Создает заголовки для авторизованных запросов
 */
export const getAuthHeaders = (): HeadersInit => {
	const initDataRaw = getInitDataForBackend();

	const headers: HeadersInit = {
		'Content-Type': 'application/json',
	};

	if (initDataRaw) {
		headers['x-telegram-init-data'] = initDataRaw;
	}

	return headers;
};

/**
 * Получает все init data в виде объекта
 */
export const getAllInitData = () => {
	return {
		user: getTelegramUser(),
		raw: getInitDataForBackend(),
		authDate: getAuthDate(),
		hash: getHash(),
		canSendAfter: initData?.canSendAfter?.() || null,
		queryId: initData?.queryId?.() || null,
	};
};
