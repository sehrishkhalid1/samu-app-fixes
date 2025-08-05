import DeviceInfo from 'react-native-device-info';
import {
  fetch as netinfoFetch,
  NetInfoStateType,
} from '@react-native-community/netinfo';
import {Device} from '../api/phoneConfirmAPI/types';

export function formatPhoneNumber(phoneNumberString: string) {
  const cleaned = ('' + phoneNumberString).replace(/\D/g, '');
  const match = cleaned.match(/^(1|)?(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    const intlCode = match[1] ? '+1 ' : '';
    return [intlCode, '(', match[2], ') ', match[3], '-', match[4]].join('');
  }
  return null;
}

export function checkObjIsEmpty(obj: Record<string, unknown>): boolean {
  return Object.keys(obj).length === 0 && obj.constructor === Object;
}

export function injectParamsToURL(
  url: string,
  params: Record<string, unknown> = {},
): string {
  Object.keys(params).map(item => {
    url = url.replace(`{${item}}`, <string>params[item]);
  });
  return url;
}

export function injectIdToURL(
  url: string,
  params: Record<string, unknown> = {},
): string {
  Object.keys(params).map(item => {
    url = url.replace(`:${item}`, <string>params[item]);
  });
  return url;
}

export function uid() {
  return `id${Math.random().toString(36).slice(-6)}`;
}

export function getUniqueId(): Promise<string> {
  return DeviceInfo.getUniqueId();
}

export async function getIpAddress() {
  const {type, details} = await netinfoFetch();
  if (type === NetInfoStateType.wifi) {
    return details.ipAddress as string;
  }
  return '';
}

export async function getUserAgent() {
  return DeviceInfo.getUserAgent();
}

export async function getDeviceObj(): Promise<Device> {
  const uuid = await getUniqueId();
  const ip = await getIpAddress();
  const ua = await getUserAgent();
  return {
    uuid,
    ip,
    ua,
  };
}

export function capitalizeFirstLetter(string: string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}
