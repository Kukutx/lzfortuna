import { pickMessages } from "@/i18n/format";

/**
 * Wording of the media components (gallery, carousel, screens, resume,
 * camera). A server component picks one language with `mediaMessages` and
 * passes it down, so a page ships only its own language.
 */
const en = {
  photographyViewer: "Photography viewer",
  closeGallery: "Close gallery",
  previousImage: "Previous image",
  nextImage: "Next image",
  goToSlide: "Go to slide {n}",
  showScreen: "Show screen {n} of {total}",
  /** The printer button's label. */
  resume: "Resume",
  printResume: "Print resume",
  resumePrinted: "Resume printed",
  printing: "Printing...",
  openResume: "Open the resume",
  download: "Download",
  saved: "Saved",
  discardResume: "Discard printed resume",
  resumePreview: "Resume preview",
  closeResumePreview: "Close resume preview",
  /** The preview's scrolling sheet. */
  resumeSheet: "Resume",
  downloadFormat: "Download {format}",
  formatSaved: "{format} saved",
  resumeOf: "{name} resume",
  camera: "Polaroid camera",
  /** Starts with the words on the lens (tapLens). */
  startCamera: "Tap lens to start the camera",
  /** Printed on the lens; keep it short. */
  tapLens: "TAP LENS",
  /** Starts with the word on the shutter button (shutter). */
  takePhoto: "Click to take a photo",
  /** Printed on the shutter button. */
  shutter: "Click",
  captured: "Captured",
  cameraUnavailable: "Unable to access camera.",
  cameraPermission: "Please allow camera permissions in your browser settings.",
  cameraMissing: "No camera found on this device.",
  cameraBusy: "Camera is already in use by another application.",
  cameraCheck: "Please check your browser settings and try again.",
};

export type MediaMessages = typeof en;

const it: MediaMessages = {
  photographyViewer: "Visualizzatore di foto",
  closeGallery: "Chiudi la galleria",
  previousImage: "Immagine precedente",
  nextImage: "Immagine successiva",
  goToSlide: "Vai alla slide {n}",
  showScreen: "Mostra la schermata {n} di {total}",
  resume: "CV",
  printResume: "Stampa il CV",
  resumePrinted: "CV stampato",
  printing: "Stampa...",
  openResume: "Apri il CV",
  download: "Scarica",
  saved: "Salvato",
  discardResume: "Scarta il CV stampato",
  resumePreview: "Anteprima del CV",
  closeResumePreview: "Chiudi l'anteprima del CV",
  resumeSheet: "CV",
  downloadFormat: "Scarica {format}",
  formatSaved: "{format} salvato",
  resumeOf: "CV di {name}",
  camera: "Fotocamera Polaroid",
  startCamera: "Tocca qui per accendere la fotocamera",
  tapLens: "TOCCA QUI",
  takePhoto: "Scatta una foto",
  shutter: "Scatta",
  captured: "Foto scattata",
  cameraUnavailable: "Impossibile accedere alla fotocamera.",
  cameraPermission:
    "Consenti l'accesso alla fotocamera nelle impostazioni del browser.",
  cameraMissing: "Nessuna fotocamera trovata su questo dispositivo.",
  cameraBusy: "La fotocamera è già usata da un'altra applicazione.",
  cameraCheck: "Controlla le impostazioni del browser e riprova.",
};

const zh: MediaMessages = {
  photographyViewer: "照片查看器",
  closeGallery: "关闭相册",
  previousImage: "上一张",
  nextImage: "下一张",
  goToSlide: "转到第 {n} 张",
  showScreen: "查看第 {n} 张截图，共 {total} 张",
  resume: "简历",
  printResume: "打印简历",
  resumePrinted: "简历已打印",
  printing: "打印中...",
  openResume: "打开简历",
  download: "下载",
  saved: "已保存",
  discardResume: "收起打印的简历",
  resumePreview: "简历预览",
  closeResumePreview: "关闭简历预览",
  resumeSheet: "简历",
  downloadFormat: "下载 {format}",
  formatSaved: "{format} 已保存",
  resumeOf: "{name}的简历",
  camera: "拍立得相机",
  startCamera: "点击镜头打开相机",
  tapLens: "点击镜头",
  takePhoto: "拍照",
  shutter: "拍照",
  captured: "拍好的照片",
  cameraUnavailable: "无法使用相机。",
  cameraPermission: "请在浏览器设置中允许网站使用相机。",
  cameraMissing: "这台设备上没有找到相机。",
  cameraBusy: "相机正被其他应用占用。",
  cameraCheck: "请检查浏览器设置后重试。",
};

export const mediaMessages = (locale: string) =>
  pickMessages<MediaMessages>({ en, it, zh }, locale);
