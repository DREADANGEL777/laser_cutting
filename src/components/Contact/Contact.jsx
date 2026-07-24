import { useState } from "react";

import { addDoc, collection, serverTimestamp } from "firebase/firestore";

import { db } from "../../firebase";

import { useLang } from "../../i18n/useLang";

import Container from "../../common/Container/Container";
import Badge from "../../common/Badge/Badge";

import { uploadFiles } from "../../utils/cloudinary";

import {
  validateFiles,
  validateForm,
  formatFileSize,
} from "../../utils/validators";

import "./Contact.css";

export default function Contact() {
  // console.log(import.meta.env.VITE_FIREBASE_PROJECT_ID);
  const { t } = useLang();

  const [name, setName] = useState("");

  const [contact, setContact] = useState("");

  const [message, setMessage] = useState("");

  const [files, setFiles] = useState([]);

  const [progress, setProgress] = useState({});

  const [errors, setErrors] = useState({});

  const [fileErrors, setFileErrors] = useState([]);

  const [dragActive, setDragActive] = useState(false);

  const [loading, setLoading] = useState(false);

  function addFiles(selectedFiles) {
    const result = validateFiles(selectedFiles, files);

    if (result.errors.length) {
      setFileErrors(result.errors);
    } else {
      setFileErrors([]);
    }

    setFiles((prev) => [...prev, ...result.validFiles]);
  }

  function handleFileChange(e) {
    const selected = Array.from(e.target.files);

    addFiles(selected);
  }

  function handleDrop(e) {
    e.preventDefault();

    setDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files);

    addFiles(droppedFiles);
  }

  function handleDragOver(e) {
    e.preventDefault();

    setDragActive(true);
  }

  function handleDragLeave() {
    setDragActive(false);
  }

  function removeFile(fileName) {
    setFiles((prev) => prev.filter((file) => file.name !== fileName));

    setProgress((prev) => {
      const copy = { ...prev };

      delete copy[fileName];

      return copy;
    });
  }

  function updateProgress(index, value) {
    setProgress((prev) => ({
      ...prev,

      [files[index]?.name]: value,
    }));
  }
  async function handleSubmit(e) {
    e.preventDefault();

    const validation = validateForm({
      name,

      contact,

      message,
    });

    if (!validation.valid) {
      setErrors(validation.errors);

      return;
    }

    setErrors({});

    setLoading(true);

    try {
      const uploadedFiles = await uploadFiles(
        files,

        updateProgress,
      );

      await addDoc(
        collection(db, "orders"),

        {
          name,

          contact,

          message,

          files: uploadedFiles,

          status: "new",

          createdAt: serverTimestamp(),
        },
      );

      setName("");

      setContact("");

      setMessage("");

      setFiles([]);

      setProgress({});

      alert(t.contact.success);
    } catch (error) {
      console.error(error);

      alert(t.contact.error);
    } finally {
      setLoading(false);
    }
  }
  return (
    <section className="contact" id="contact">
      <Container>
        <Badge>{t.contact.badge}</Badge>

        <h2 className="section-title">{t.contact.title}</h2>

        <p className="contact-description">{t.contact.subtitle}</p>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.contact.name}
            />

            {errors.name && <span className="error">{errors.name}</span>}

            <input
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={t.contact.contact}
            />

            {errors.contact && <span className="error">{errors.contact}</span>}

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contact.message}
              rows="5"
            />

            {errors.message && <span className="error">{errors.message}</span>}
            <div
              className={`upload-box ${dragActive ? "active" : ""}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                id="file-upload"
                type="file"
                multiple
                hidden
                onChange={handleFileChange}
              />

              <label htmlFor="file-upload">
                <span className="upload-icon">📎</span>

                <strong>{t.contact.uploadTitle}</strong>

                <span>{t.contact.uploadSubtitle}</span>

                <small>
                  {t.contact.maxFiles}

                  {" • "}

                  {t.contact.maxSize}
                </small>
              </label>
            </div>

            {fileErrors.length > 0 && (
              <div className="file-errors">
                {fileErrors.map((error, index) => (
                  <p key={index}>{error}</p>
                ))}
              </div>
            )}

            {files.length > 0 && (
              <div className="files-wrapper">
                <h4>{t.contact.selectedFiles}</h4>

                {files.map(
                  // eslint-disable-next-line no-unused-vars
                  (file, index) => (
                    <div className="file-item" key={file.name + file.size}>
                      <div className="file-info">
                        <span>📄 {file.name}</span>

                        <small>{formatFileSize(file.size)}</small>
                      </div>

                      {progress[file.name] !== undefined && (
                        <div className="progress-container">
                          <div
                            className="progress-bar"
                            style={{
                              width: `${progress[file.name]}%`,
                            }}
                          />
                        </div>
                      )}

                      <button
                        type="button"
                        className="remove-file"
                        onClick={() => removeFile(file.name)}
                      >
                        ✕
                      </button>
                    </div>
                  ),
                )}
              </div>
            )}

            <button type="submit" disabled={loading}>
              {loading ? t.contact.sending : t.contact.send}
            </button>
          </form>

          <div className="contact-info">
            <h3>{t.contact.contactsTitle}</h3>

            <p>📞 +380 XX XXX XX XX</p>

            <p>✉ example@gmail.com</p>

            <p>Telegram / Viber</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
