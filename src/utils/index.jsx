// src/utils/index.js

export const createPageUrl = (pageName) => {
    // Example: convert page name to URL-friendly format
    if (!pageName) return "/";
    return `/${pageName.toLowerCase().replace(/\s+/g, '-')}`;
  };
  
  // Keep existing exports
  export const formatPhoneNumber = (phone) => {
    if (!phone) return "";
    const cleaned = ("" + phone).replace(/\D/g, "");
    const match = cleaned.match(/^(\d{1,3})(\d{1,3})?(\d{1,4})?$/);
    if (!match) return phone;
    return [match[1], match[2], match[3]].filter(Boolean).join("-");
  };
  
  export const passwordStrength = (password) => {
    let score = 0;
    if (!password) return 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };
  