'use client'

import { useState, useRef, useEffect } from 'react';

interface PopulationMapProps {
  selectedYear?: string;
}

export function PopulationMap({ selectedYear = '2025' }: PopulationMapProps) {
  const [year, setYear] = useState([parseInt(selectedYear)]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    setYear([parseInt(selectedYear)]);
  }, [selectedYear]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

  }, [year]);
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 h-[500px]">
      <div className='w-full h-full'>
      <iframe
        src={`https://webmap.miraie.ai/geoserver/www/demo/23211/pred/water_pipe_future_death_prediction.html`}
        className='w-full h-full border-0 '
        style={{ border: 0 }}
      ></iframe>
    </div>
    </div>
  );
}
