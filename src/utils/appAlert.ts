import { Alert, Platform } from "react-native";

// Alertas compatibles con Android, iOS y Web.
// Alerts compatible with Android, iOS and Web.
export const AppAlert = {
  alert(...args: Parameters<typeof Alert.alert>) {
    const [title, message, buttons] = args;

    // Mantener comportamiento nativo.
    // Preserve native behavior.
    if (Platform.OS !== "web") {
      Alert.alert(...args);
      return;
    }

    const text: string = message
      ? `${title ?? ""}\n\n${message}`
      : (title ?? "");
    // Mensaje informativo.
    // Informational message.
    if (!buttons || buttons.length <= 1) {
      window.alert(text);
      buttons?.[0]?.onPress?.();
      return;
    }

    // Confirmacion con dos opciones.
    // Confirmation with two options.
    if (buttons.length === 2) {
      const cancelButton =
        buttons.find((button) => button.style === "cancel") ?? buttons[0];

      const confirmButton = buttons.find((button) => button !== cancelButton);

      if (window.confirm(text)) {
        confirmButton?.onPress?.();
      } else {
        cancelButton?.onPress?.();
      }

      return;
    }

    window.alert("Esta confirmación no está disponible en web.");
  },
};
