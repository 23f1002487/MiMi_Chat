import CryptoJS from 'crypto-js';

export class EncryptionService {
  private secretKey: string = 'MiMiChat-Secret-Key-2025'; // Should be stored securely

  encrypt(message: string): string {
    try {
      const encrypted = CryptoJS.AES.encrypt(message, this.secretKey).toString();
      return encrypted;
    } catch (error) {
      console.error('Encryption failed:', error);
      return message;
    }
  }

  decrypt(encryptedMessage: string): string {
    try {
      const decrypted = CryptoJS.AES.decrypt(encryptedMessage, this.secretKey);
      return decrypted.toString(CryptoJS.enc.Utf8);
    } catch (error) {
      console.error('Decryption failed:', error);
      return encryptedMessage;
    }
  }

  generateMessageHash(message: string): string {
    return CryptoJS.SHA256(message).toString();
  }

  verifyMessageIntegrity(message: string, hash: string): boolean {
    const computedHash = this.generateMessageHash(message);
    return computedHash === hash;
  }

  encryptObject(obj: any): string {
    try {
      const jsonString = JSON.stringify(obj);
      return this.encrypt(jsonString);
    } catch (error) {
      console.error('Object encryption failed:', error);
      return JSON.stringify(obj);
    }
  }

  decryptObject<T>(encryptedData: string): T | null {
    try {
      const decrypted = this.decrypt(encryptedData);
      return JSON.parse(decrypted) as T;
    } catch (error) {
      console.error('Object decryption failed:', error);
      return null;
    }
  }
}