
import {
  doc,
  setDoc,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";

import {
  ImageManipulator,
  SaveFormat,
} from "expo-image-manipulator";

import { auth, db } from "../firebase/config";

const AVATAR_SIZE = 150;
const MAX_BASE64_LENGTH = 136000;

// Verificar el propietario de la sesión.
// Verify the authenticated user.
function requireUser(uid: string) {
  if (auth.currentUser?.uid !== uid) {
    throw new Error("Usuario no autorizado.");
  }
}

// Guardar avatar comprimido en Firestore.
// Save compressed avatar in Firestore.
export async function saveAvatar(
  uid: string,
  uri: string,
  width: number,
  height: number
) {
  requireUser(uid);

  // Recortar la imagen en formato cuadrado.
  // Crop the image into a square.
  const size = Math.min(width, height);

  const context = ImageManipulator.manipulate(uri);

  context.crop({
    originX: Math.floor((width - size) / 2),
    originY: Math.floor((height - size) / 2),
    width: size,
    height: size,
  });

  // Reducir la resolución a 150 x 150.
  // Resize the image to 150 x 150.
  context.resize({
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
  });

  const image = await context.renderAsync();

  const result = await image.saveAsync({
    compress: 0.5,
    format: SaveFormat.JPEG,
    base64: true,
  });

  const avatarBase64 = result.base64;

  // Validar tamaño antes de guardar.
  // Validate size before saving.
  if (
    !avatarBase64 ||
    avatarBase64.length > MAX_BASE64_LENGTH
  ) {
    throw new Error("La imagen no es válida o es demasiado grande.");
  }

  // Verificar nuevamente la sesión.
  // Verify the session again.
  requireUser(uid);

  await setDoc(doc(db, "profiles", uid), {
    avatarBase64,
  });
}

// Escuchar cambios del avatar en Firestore.
// Listen for avatar changes in Firestore.
export function subscribeAvatar(
  uid: string,
  onChange: (uri: string | null) => void,
  onError: (error: Error) => void
) {
  requireUser(uid);

  return onSnapshot(
    doc(db, "profiles", uid),
    (snapshot) => {
      const avatarBase64 =
        snapshot.data()?.avatarBase64;

      onChange(
        typeof avatarBase64 === "string" &&
        avatarBase64.length > 0
          ? `data:image/jpeg;base64,${avatarBase64}`
          : null
      );
    },
    onError
  );
}

// Eliminar avatar de Firestore.
// Remove avatar from Firestore.
export async function removeAvatar(uid: string) {
  requireUser(uid);

  await deleteDoc(doc(db, "profiles", uid));
}
