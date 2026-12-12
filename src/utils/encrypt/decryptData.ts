export async function decryptData(encryptedBase64: string, secretKey: string): Promise<string | null> {
  try {
    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const combinedString = atob(encryptedBase64);
    const combined = new Uint8Array(combinedString.length);
    for (let i = 0; i < combinedString.length; i++) {
      combined[i] = combinedString.charCodeAt(i);
    }

    const iv = combined.slice(0, 12);
    const ciphertext = combined.slice(12);

    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      encoder.encode(secretKey),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    );

    const saltString = process.env.NEXT_PUBLIC_UNIQUE_SALT;
    if (!saltString) {
      throw new Error("NEXT_PUBLIC_UNIQUE_SALT is not defined");
    }

    const key = await crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: encoder.encode(saltString),
        iterations: 100000,
        hash: "SHA-256",
      },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );

    const decrypted = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      key,
      ciphertext
    );

    return decoder.decode(decrypted);
  } catch (error) {
    console.error("Error decryption:", error);
    return null;
  }
}