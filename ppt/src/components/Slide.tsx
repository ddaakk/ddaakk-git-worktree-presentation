"use client";

import { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SlideProps {
  title?: string;
  children: ReactNode;
  variant?: "default" | "title" | "code" | "image";
}

export function Slide({ title, children, variant = "default" }: SlideProps) {
  if (variant === "title") {
    return (
      <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center max-w-4xl px-8">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col bg-white">
      {title && (
        <div className="px-12 pt-10 pb-4">
          <h1 className="text-4xl font-bold text-slate-800 border-b-4 border-orange-500 pb-3 inline-block">
            {title}
          </h1>
        </div>
      )}
      <div className="flex-1 px-12 py-6 overflow-auto">
        {children}
      </div>
    </div>
  );
}

export function SlideTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="text-6xl font-bold text-slate-800 mb-6 leading-tight">
      {children}
    </h1>
  );
}

export function SlideSubtitle({ children }: { children: ReactNode }) {
  return (
    <p className="text-2xl text-slate-600 mt-4">
      {children}
    </p>
  );
}

export function BulletList({ items }: { items: (string | ReactNode)[] }) {
  return (
    <ul className="space-y-4 text-xl text-slate-700">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3">
          <span className="text-orange-500 mt-1.5">●</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CodeBlock({ children, title }: { children: string; title?: string }) {
  return (
    <div className="bg-slate-900 rounded-lg overflow-hidden shadow-lg">
      {title && (
        <div className="bg-slate-800 px-4 py-2 text-slate-400 text-sm font-mono">
          {title}
        </div>
      )}
      <pre className="p-4 text-slate-100 font-mono text-base overflow-x-auto">
        <code>{children}</code>
      </pre>
    </div>
  );
}

export function ImageBox({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="flex flex-col items-center">
      <img
        src={src}
        alt={alt}
        className="rounded-lg shadow-lg max-h-[400px] object-contain"
      />
      {caption && (
        <figcaption className="mt-3 text-slate-600 text-base italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function TwoColumn({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-8 h-full">
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
}

export function Highlight({ children, color = "orange" }: { children: ReactNode; color?: string }) {
  const colors: Record<string, string> = {
    orange: "bg-orange-100 text-orange-800",
    blue: "bg-blue-100 text-blue-800",
    green: "bg-green-100 text-green-800",
    red: "bg-red-100 text-red-800",
  };

  return (
    <span className={`px-2 py-0.5 rounded font-medium ${colors[color] || colors.orange}`}>
      {children}
    </span>
  );
}

export function ComparisonTable({
  headers,
  rows
}: {
  headers: string[];
  rows: string[][]
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-slate-100">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-6 py-4 font-semibold text-slate-800 text-lg">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-slate-50">
              {row.map((cell, j) => (
                <td key={j} className="px-6 py-4 text-slate-700">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
