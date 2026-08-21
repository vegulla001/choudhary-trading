import * as Keychain from 'react-native-keychain';
import {SERVICE_NAME} from '@env';

export const authStorage = {
  async saveSession(sessionId: string): Promise<void> {
    await Keychain.setGenericPassword(
      'session',
      sessionId,
      {
        service: SERVICE_NAME,
      },
    );
  },

  async getSession(): Promise<string | null> {
    const credentials = await Keychain.getGenericPassword({
      service: SERVICE_NAME,
    });

    if (!credentials) {
      return null;
    }

    return credentials.password;
  },

  async clearSession(): Promise<void> {
    await Keychain.resetGenericPassword({
      service: SERVICE_NAME,
    });
  },
};