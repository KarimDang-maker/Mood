/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Adresse qui reçoit les formulaires (multipart) (facultatif). Sans elle, les demandes partent par WhatsApp. */
  readonly VITE_FORM_ENDPOINT?: string
}
