/** Pre-select a subject in the inquiry form and open the contact page. */
export function prefillContact(value: string) {
  if (typeof window === "undefined") return;
  const url = `/contact?subject=${encodeURIComponent(value)}`;
  window.location.href = url;
}
