/**
 * Simple memory system for storing and retrieving information
 */
export class Memory {
  private store: Map<string, unknown>;

  constructor() {
    this.store = new Map();
  }

  /**
   * Store a value in memory
   */
  remember(key: string, value: unknown): void {
    this.store.set(key, value);
  }

  /**
   * Retrieve a value from memory
   */
  recall<T = unknown>(key: string): T | undefined {
    return this.store.get(key) as T;
  }

  /**
   * Clear a specific memory
   */
  forget(key: string): boolean {
    return this.store.delete(key);
  }

  /**
   * Clear all memories
   */
  clear(): void {
    this.store.clear();
  }

  /**
   * Check if a memory exists
   */
  has(key: string): boolean {
    return this.store.has(key);
  }

  /**
   * Get all stored keys
   */
  keys(): string[] {
    return Array.from(this.store.keys());
  }

  /**
   * Get the number of stored memories
   */
  size(): number {
    return this.store.size;
  }
}
