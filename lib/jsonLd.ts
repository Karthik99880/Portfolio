// Escapes "<" so page text can never close the script tag early.
export const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");
