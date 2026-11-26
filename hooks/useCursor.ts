"use client";

export type CursorState = "default" | "link" | "view" | "hidden" | "native";

export interface CursorOptions {
  type?: CursorState;
  text?: string;
}

export interface CursorProps {
  "data-cursor"?: CursorState;
  "data-cursor-text"?: string;
}

export function useCursor(
  options: CursorState | CursorOptions = "link",
  customText?: string
): CursorProps {
  if (typeof options === "string") {
    return {
      "data-cursor": options,
      ...(customText ? { "data-cursor-text": customText } : {}),
    };
  }

  const { type = "link", text } = options || {};
  return {
    "data-cursor": type,
    ...(text || customText ? { "data-cursor-text": text || customText } : {}),
  };
}

export default useCursor;
