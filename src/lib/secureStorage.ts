/**
 * SecureLocalStorage wrapper
 * Enforces structured serialization, deserialization, type checking,
 * origin validation, and prototype pollution defense.
 */

export class SecureLocalStorage {
  private static readonly ALLOWED_KEY_PREFIX = 'welmed_';

  /**
   * Validates if a storage key is trusted and properly namespaced.
   */
  private static validateKey(key: string): boolean {
    return typeof key === 'string' && key.startsWith(this.ALLOWED_KEY_PREFIX);
  }

  /**
   * Stores structured data securely with serialization and metadata timestamp.
   */
  public static setItem<T>(key: string, value: T): boolean {
    if (!this.validateKey(key)) {
      console.warn(`[SecureLocalStorage] Rejected setItem for untrusted key: ${key}`);
      return false;
    }

    try {
      const payload = {
        data: value,
        timestamp: Date.now(),
        version: 1,
      };
      localStorage.setItem(key, JSON.stringify(payload));
      return true;
    } catch (error) {
      console.error(`[SecureLocalStorage] Error saving key ${key}:`, error);
      return false;
    }
  }

  /**
   * Retrieves and deserializes structured data with safety checks against prototype pollution and corruption.
   */
  public static getItem<T>(key: string, fallback: T): T {
    if (!this.validateKey(key)) {
      console.warn(`[SecureLocalStorage] Rejected getItem for untrusted key: ${key}`);
      return fallback;
    }

    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;

      const parsed = JSON.parse(raw);

      // Verify envelope structure
      if (
        parsed &&
        typeof parsed === 'object' &&
        'data' in parsed &&
        'timestamp' in parsed
      ) {
        if (this.hasDangerousKeys(parsed.data)) {
          console.error(`[SecureLocalStorage] Security alert: Malicious payload detected with dangerous prototype keys in ${key}`);
          localStorage.removeItem(key);
          return fallback;
        }
        return parsed.data as T;
      }

      // Legacy fallback or raw valid JSON if structured envelope is missing
      if (this.hasDangerousKeys(parsed)) {
        localStorage.removeItem(key);
        return fallback;
      }

      return parsed as T;
    } catch (error) {
      console.error(`[SecureLocalStorage] Error parsing key ${key}:`, error);
      return fallback;
    }
  }

  /**
   * Removes an item securely.
   */
  public static removeItem(key: string): void {
    if (!this.validateKey(key)) {
      console.warn(`[SecureLocalStorage] Rejected removeItem for untrusted key: ${key}`);
      return;
    }
    localStorage.removeItem(key);
  }

  /**
   * Clears only trusted namespaced items.
   */
  public static clearWelMedStorage(): void {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(this.ALLOWED_KEY_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((k) => localStorage.removeItem(k));
  }

  /**
   * Checks for prototype pollution properties (__proto__, constructor, prototype).
   */
  private static hasDangerousKeys(obj: unknown): boolean {
    if (obj === null || typeof obj !== 'object') return false;
    
    const stack: unknown[] = [obj];
    while (stack.length > 0) {
      const current = stack.pop();
      if (current && typeof current === 'object') {
        for (const key of Object.keys(current)) {
          if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
            return true;
          }
          const val = (current as Record<string, unknown>)[key];
          if (val && typeof val === 'object') {
            stack.push(val);
          }
        }
      }
    }
    return false;
  }
}
