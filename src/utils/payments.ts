/**
 * Opens Gumroad's overlay checkout popup
 * @param url - The Gumroad product URL (e.g., https://gum.co/productId?wanted=true)
 */
export const openGumroadOverlay = (url: string) => {
  if (!url) return;

  // Gumroad's overlay is triggered by clicking links with data-gumroad-overlay-checkout
  // For programmatic opening, we create a temporary link and click it
  const link = document.createElement("a");
  link.className = "gumroad-button";
  link.href = url;
  link.setAttribute("data-gumroad-overlay-checkout", "true");
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
