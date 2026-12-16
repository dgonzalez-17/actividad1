import React from "react";
import "./Button.css";

export function Button({ children, onClick, title, variant = "primary", type = "button", disabled = false }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant}`}
      title={title}
    >
      {children}
    </button>
  );
}