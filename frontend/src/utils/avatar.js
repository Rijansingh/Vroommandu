export const generateAvatar = (email, gender, seedValue = '') => {
  // Use a highly stable, non-hotlinked public icon URL
  // This is a common CDN for FontAwesome icons which is very stable
  return "https://cdnjs.cloudflare.com/ajax/libs/flowbite/2.3.0/images/people/profile-picture-5.jpg";
};

// Highly stable fallback that uses a simple data URI if external services are blocked
export const getStableFallback = (name, gender) => {
  // This is a simple SVG data URI of a user circle icon
  // It's 100% stable because it's embedded in the code
  return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%239B1C1C'><path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z'/></svg>`;
};
