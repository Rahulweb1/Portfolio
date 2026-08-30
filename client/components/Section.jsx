import React from "react";

export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-28 ${className}`}>
      <div>{children}</div>
    </section>
  );
}
