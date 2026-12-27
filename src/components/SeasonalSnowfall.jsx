'use client';

import { useEffect, useState } from 'react';
import Snowfall from '@/components/Snowfall';
import { isSnowSeason } from '@/lib/snow-season.mjs';

export default function SeasonalSnowfall() {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const updateSeason = () => setIsActive(isSnowSeason(new Date()));

    updateSeason();
    const intervalId = window.setInterval(updateSeason, 60_000);

    return () => window.clearInterval(intervalId);
  }, []);

  return isActive ? <Snowfall /> : null;
}
