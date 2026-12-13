/**
 * Local-only event logger stub.
 *
 * Velora ships with NO external tracking: nothing is sent anywhere.
 * In development, events are printed to the console so you can see
 * what would be logged; in production this is a no-op. If you ever
 * want real analytics, wire your own provider in here deliberately.
 */
export function logEvent(
  name: string,
  props?: Record<string, string | number | boolean>
): void {
  if (process.env.NODE_ENV === "development") {
    // eslint-disable-next-line no-console
    console.debug("[velora:event]", name, props ?? {});
  }
}
