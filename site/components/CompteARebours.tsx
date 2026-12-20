"use client";

import { useEffect, useState } from "react";

const TOUR1 = new Date("2027-04-18T08:00:00+02:00");

export default function CompteARebours() {
  const [jours, setJours] = useState<number | null>(null);
  useEffect(() => {
    setJours(Math.ceil((TOUR1.getTime() - Date.now()) / 86400000));
  }, []);
  if (jours == null || jours < 0) return null;
  return <p className="rebours"><strong>{jours}</strong> jours avant le premier tour</p>;
}
