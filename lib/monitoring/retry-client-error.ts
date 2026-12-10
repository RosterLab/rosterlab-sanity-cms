/** Retrying a missing bundle needs a fresh document and asset manifest. */
export function retryClientError(error: Error, reset: () => void): void {
  if (
    error.name === "ChunkLoadError" ||
    /Loading (?:CSS )?chunk .* failed/i.test(error.message)
  ) {
    window.location.reload();
    return;
  }
  reset();
}
