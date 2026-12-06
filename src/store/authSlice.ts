
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

// Información del usuario autenticado.
// Authenticated user information.
export type AuthUser = {
  uid: string;
  email: string | null;
};

// Estado de autenticación y perfil.
// Authentication and profile state.
type AuthState = {
  user: AuthUser | null;
  initializing: boolean;
  avatarUri: string | null;
};

// Estado inicial.
// Initial state.
const initialState: AuthState = {
  user: null,
  initializing: true,
  avatarUri: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    // Guardar o limpiar el usuario autenticado.
    // Save or clear the authenticated user.
    setUser: (
      state,
      action: PayloadAction<AuthUser | null>
    ) => {
      // Limpiar el avatar al cambiar de usuario
      // o al cerrar sesión.
      // Clear the avatar when switching users
      // or signing out.
      if (
        !action.payload ||
        state.user?.uid !== action.payload.uid
      ) {
        state.avatarUri = null;
      }

      state.user = action.payload;
      state.initializing = false;
    },

    // Actualizar el avatar del usuario autenticado.
    // Update the authenticated user's avatar.
    setAvatar: (
      state,
      action: PayloadAction<{
        uid: string;
        uri: string | null;
      }>
    ) => {
      if (state.user?.uid === action.payload.uid) {
        state.avatarUri = action.payload.uri;
      }
    },
  },
});

export const { setUser, setAvatar } = authSlice.actions;

export default authSlice.reducer;
