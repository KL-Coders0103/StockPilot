import axios from 'axios';

/**
 * Safely extracts a readable message from an unknown error object.
 * Used in catch blocks to avoid `any` type warnings.
 */
export function getErrorMessage(err: unknown, fallback = 'Something went wrong'): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as { message?: string } | undefined;
    return data?.message ?? fallback;
  }
  if (err instanceof Error) return err.message;
  return fallback;
}