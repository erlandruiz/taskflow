
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";

import { useState } from "react";
import { useSelector } from "react-redux";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";

import { COLORS } from "../constants/theme";

import {
  saveAvatar,
  removeAvatar,
} from "../services/profileFirestore";

import type { RootState } from "../store/store";

export function ProfileScreen() {

  // Obtener usuario autenticado.
  // Get authenticated user.
  const user = useSelector(
    (state: RootState) => state.auth.user
  );

  // Obtener avatar desde Redux.
  // Get avatar from Redux.
  const avatarUri = useSelector(
    (state: RootState) => state.auth.avatarUri
  );

  const [isPicking, setIsPicking] = useState(false);

  // Mostrar mensajes segun la plataforma.
  // Display messages based on the platform.
  const showError = (message: string) => {
    if (Platform.OS === "web") {
      window.alert(message);
    } else {
      Alert.alert("Error", message);
    }
  };

  // Seleccionar y guardar avatar en Firebase.
  // Select and save avatar in Firebase.
  const handlePickImage = async () => {
    const uid = auth.currentUser?.uid;

    if (!uid || isPicking) return;

    try {
      if (Platform.OS !== "web") {
        setIsPicking(true);
      }

      const result =
        await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ["images"],
          allowsEditing: Platform.OS !== "web",
          aspect: [1, 1],
          quality: 0.7,
        });

      // Conservar foto si el usuario cancela.
      // Keep photo if the user cancels.
      if (result.canceled) return;

      setIsPicking(true);

      const image = result.assets[0];

      await saveAvatar(
        uid,
        image.uri,
        image.width,
        image.height
      );

    } catch (error) {
      console.error("Error al guardar avatar:", error);

      showError(
        "No se pudo guardar la fotografía."
      );

    } finally {
      setIsPicking(false);
    }
  };

  // Eliminar avatar de Firebase.
  // Remove avatar from Firebase.
  const handleRemoveAvatar = async () => {
    const uid = auth.currentUser?.uid;

    if (!uid || isPicking) return;

    setIsPicking(true);

    try {
      await removeAvatar(uid);

    } catch (error) {
      console.error("Error al eliminar avatar:", error);

      showError(
        "No se pudo eliminar la fotografía."
      );

    } finally {
      setIsPicking(false);
    }
  };

  // Ejecutar cierre de sesion.
  // Execute sign out.
  const performLogout = async () => {
    try {
      await signOut(auth);

    } catch (error) {
      console.error("Error al cerrar sesión:", error);

      showError(
        "No se pudo cerrar la sesión. Inténtalo nuevamente."
      );
    }
  };

  // Confirmar cierre de sesion segun plataforma.
  // Confirm sign out based on platform.
  const handleLogout = () => {

    // Confirmacion para navegadores web.
    // Web browser confirmation.
    if (Platform.OS === "web") {
      const confirmed = window.confirm(
        "¿Estás seguro de que deseas cerrar sesión?"
      );

      if (confirmed) {
        void performLogout();
      }

      return;
    }

    // Confirmacion para Android e iOS.
    // Android and iOS confirmation.
    Alert.alert(
      "Cerrar sesión",
      "¿Estás seguro de que deseas cerrar sesión?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Cerrar sesión",
          style: "destructive",
          onPress: performLogout,
        },
      ]
    );
  };



  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={styles.title}>
          Mi Perfil
        </Text>

        <Text style={styles.subtitle}>
          Información de mi cuenta
        </Text>
      </View>

      <View style={styles.profileCard}>

        {/* Avatar del usuario / User avatar */}
        {avatarUri ? (
          <Image
            source={{ uri: avatarUri }}
            style={styles.avatar}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Ionicons
              name="person"
              size={52}
              color={COLORS.primary}
            />
          </View>
        )}

        <Text style={styles.name}>
          Mi cuenta
        </Text>

        <Text style={styles.email}>
          {user?.email ?? "Correo no disponible"}
        </Text>

        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>
            Activo
          </Text>
        </View>

        {/* Seleccionar foto / Select photo */}
        <TouchableOpacity
          style={[
            styles.photoButton,
            isPicking && styles.disabledButton,
          ]}
          onPress={handlePickImage}
          disabled={isPicking || !user}
        >
          <Ionicons
            name="images-outline"
            size={22}
            color="#FFFFFF"
          />

          <Text style={styles.photoButtonText}>
            {isPicking
              ? "Seleccionando..."
              : avatarUri
                ? "Cambiar foto"
                : "Seleccionar foto"}
          </Text>
        </TouchableOpacity>

        {/* Eliminar foto / Remove photo */}
        {avatarUri && (
          <TouchableOpacity
            onPress={handleRemoveAvatar}
            disabled={isPicking}
          >
            <Text style={styles.removePhotoText}>
              Eliminar foto
            </Text>
          </TouchableOpacity>
        )}

      </View>

      {/* Cerrar sesión / Sign out */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>
          Cerrar sesión
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 70,
    paddingBottom: 30,
  },

  header: {
    marginBottom: 24,
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: COLORS.primary,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.textLight,
  },

  profileCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: "center",

    // Sombra en iOS / iOS shadow
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,

    // Sombra en Android / Android shadow
    elevation: 3,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 16,
    backgroundColor: COLORS.background,
  },

  avatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "#EDE9FE",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },

  name: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: 6,
  },

  email: {
    fontSize: 14,
    color: COLORS.textLight,
    textAlign: "center",
  },

  statusBadge: {
    backgroundColor: COLORS.success,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
  },

  statusText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },

  photoButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    paddingVertical: 14,
    width: "100%",
    gap: 8,
    marginTop: 24,
  },

  photoButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  disabledButton: {
    opacity: 0.6,
  },

  removePhotoText: {
    color: COLORS.danger,
    fontSize: 14,
    fontWeight: "600",
    marginTop: 16,
  },

  logoutButton: {
    backgroundColor: COLORS.danger,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
  },

  logoutText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
});
