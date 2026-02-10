export interface TranslationRequest {
  id: string;
  original: string;
}

export interface TranslationResponse {
  id: string;
  original: string;
  translation: string;
}
