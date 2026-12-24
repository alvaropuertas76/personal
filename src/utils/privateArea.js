// Acceso a la zona privada. La contraseña nunca se compara con nada escrito
// en el código: se usa para descifrar los datos del calendario, y si no es
// la correcta el descifrado falla.
import encrypted from 'virtual:private-config';

const STORAGE_KEY = 'privateConfig';

export const isConfigured = encrypted !== null;

const fromBase64 = (text) => Uint8Array.from(atob(text), (char) => char.charCodeAt(0));

export async function unlock(password) {
  const material = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: fromBase64(encrypted.salt),
      iterations: encrypted.iterations,
    },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );

  let plain;
  try {
    plain = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: fromBase64(encrypted.iv) },
      key,
      fromBase64(encrypted.data)
    );
  } catch {
    return false; // contraseña incorrecta
  }
  // Se conserva solo en esta pestaña y se borra al cerrarla
  sessionStorage.setItem(STORAGE_KEY, new TextDecoder().decode(plain));
  return true;
}

export function getPrivateConfig() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function lock() {
  sessionStorage.removeItem(STORAGE_KEY);
}
