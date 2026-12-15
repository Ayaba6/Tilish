import { Capacitor } from '@capacitor/core';

/** true dans l'appli Android/iOS, false sur le site web */
export const isNative = Capacitor.isNativePlatform();
export const platform = Capacitor.getPlatform(); // 'android' | 'ios' | 'web'
