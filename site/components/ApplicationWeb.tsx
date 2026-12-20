"use client";
import { useEffect } from "react";

// Enregistre le service worker : le site s'installe comme une application
// et les pages déjà vues restent lisibles hors ligne.
export default function ApplicationWeb() {
  useEffect(() => {
    if ("serviceWorker" in navigator && location.hostname !== "localhost") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);
  return null;
}
