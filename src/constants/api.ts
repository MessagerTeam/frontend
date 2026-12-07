import { Platform } from 'react-native';

const configuredApiBaseUrl =
    Platform.OS === 'ios'
        ? process.env.EXPO_PUBLIC_API_URL_IOS ??
          process.env.EXPO_PUBLIC_API_URL ??
          'http://localhost:5000/api/v1'
        : process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:5000/api/v1';
const normalizedApiBaseUrl = configuredApiBaseUrl.replace(/\/+$/, '');

export const API_BASE_URL =
    Platform.OS === 'android'
        ? normalizedApiBaseUrl.replace(
              /^(https?:\/\/)(localhost|127\.0\.0\.1)(?=[:/])/i,
              (_match: string, protocol: string) => `${protocol}10.0.2.2`,
          )
        : normalizedApiBaseUrl;
