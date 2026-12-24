import { Platform } from 'react-native';

/** The data service (server/README.md). With no address, everything in this folder is switched off. */
export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? '').trim().replace(/\/+$/, '');
export const ONLINE = API_URL !== '';

/**
 * TEMPORARY: accounts for the web test version only (user decision, 23 December 2026). The phone app never has them.
 * To remove them later, set this to false (then app/account.tsx and the account parts here can be deleted).
 */
export const WEB_ACCOUNTS = ONLINE && Platform.OS === 'web';
