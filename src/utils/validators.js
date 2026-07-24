export const MAX_FILES = 5;

export const MAX_FILE_SIZE = 20 * 1024 * 1024; // 20 MB

export const ALLOWED_EXTENSIONS = [
  "jpg",
  "jpeg",
  "png",

  "glb",
  "gltf",

  "3mf",
  "amf",

  "stl",
  "obj",

  "step",
  "stp",

  "iges",
  "igs",

  "dxf",
  "svg",

  "pdf",
];

export function getExtension(fileName) {
  return fileName.split(".").pop().toLowerCase();
}

export function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + " B";

  if (bytes < 1024 * 1024)
    return (bytes / 1024).toFixed(1) + " KB";

  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

export function validateFile(file) {
  const extension = getExtension(file.name);

  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return {
      valid: false,
      message: `Формат .${extension} не підтримується.`,
    };
  }

  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      message: `${file.name} перевищує 20 MB.`,
    };
  }

  return {
    valid: true,
  };
}

export function validateFiles(selectedFiles, currentFiles = []) {
  const errors = [];

  const validFiles = [];

  if (selectedFiles.length + currentFiles.length > MAX_FILES) {
    errors.push(`Максимум ${MAX_FILES} файлів.`);
    return {
      validFiles,
      errors,
    };
  }

  for (const file of selectedFiles) {
    const validation = validateFile(file);

    if (!validation.valid) {
      errors.push(validation.message);
      continue;
    }


    const duplicate = currentFiles.find(
      (f) =>
        f.name === file.name &&
        f.size === file.size
    );

    if (duplicate) {
      errors.push(`${file.name} вже доданий.`);
      continue;
    }

    validFiles.push(file);
  }

  return {
    validFiles,
    errors,
  };
}

export function validateName(name) {
  if (!name.trim()) {
    return "Вкажіть ім'я.";
  }

  if (name.trim().length < 2) {
    return "Ім'я занадто коротке.";
  }

  return "";
}


export function validateContact(contact) {
  if (!contact.trim()) {
    return "Вкажіть телефон або Email.";
  }

  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const phoneRegex =
    /^[+]?[\d\s()-]{8,20}$/;

  if (
    !emailRegex.test(contact) &&
    !phoneRegex.test(contact)
  ) {
    return "Некоректний телефон або Email.";
  }

  return "";
}


export function validateMessage(message) {
  if (!message.trim()) {
    return "Опишіть замовлення.";
  }

  if (message.trim().length < 10) {
    return "Опис занадто короткий.";
  }

  return "";
}

export function validateForm({
  name,
  contact,
  message,
}) {
  const errors = {};

  const nameError = validateName(name);
  const contactError = validateContact(contact);
  const messageError = validateMessage(message);

  if (nameError)
    errors.name = nameError;

  if (contactError)
    errors.contact = contactError;

  if (messageError)
    errors.message = messageError;

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}