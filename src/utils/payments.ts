/**
 * Opens a payment checkout page
 * @param url - The checkout URL to redirect to
 */
export const openCheckout = (url: string) => {
  if (!url) return;
  window.location.href = url;
};
