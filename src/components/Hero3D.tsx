"use client";
import React from 'react';

export default function Hero3D() {
  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: -1,
        backgroundColor: '#0b0f17',
        backgroundImage:
          'linear-gradient(to right, rgba(38, 49, 69, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(38, 49, 69, 0.35) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        borderBottom: '1px solid #263145',
      }}
    />
  );
}
