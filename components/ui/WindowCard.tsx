/*
 * From Uiverse.io by EmmaxPlay - https://uiverse.io/EmmaxPlay/curvy-stingray-36
 * MIT License, Copyright (c) EmmaxPlay
 */
"use client";

import type { CSSProperties, ReactNode } from "react";
import "./WindowCard.css";

interface WindowCardProps {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export default function WindowCard({
  children,
  className = "",
  style,
}: WindowCardProps) {
  return (
    <div
      className={`uiverse-window-card ${className}`.trim()}
      style={style}
    >
      <div className="uiverse-window-card__tools">
        <div className="uiverse-window-card__circle">
          <span className="uiverse-window-card__dot uiverse-window-card__dot--red" />
        </div>
        <div className="uiverse-window-card__circle">
          <span className="uiverse-window-card__dot uiverse-window-card__dot--yellow" />
        </div>
        <div className="uiverse-window-card__circle">
          <span className="uiverse-window-card__dot uiverse-window-card__dot--green" />
        </div>
      </div>
      <div className="uiverse-window-card__content">{children}</div>
    </div>
  );
}
