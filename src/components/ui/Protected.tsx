"use client";

import { useSyncExternalStore } from "react";

function decode(encoded: string) {
  const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
  return [...new TextDecoder().decode(bytes)].reverse().join("");
}

const noopSubscribe = () => () => {};

/** Decodes only in the browser; the server-rendered HTML never contains the plain value. */
function useDecoded(encoded: string) {
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  return isClient ? decode(encoded) : null;
}

const noJs = <noscript>(please enable JavaScript to see this)</noscript>;

/** Multi-line text (e.g. a postal address) that is only assembled in the browser. */
export function ProtectedText({ encoded }: { encoded: string }) {
  const value = useDecoded(encoded);
  return (
    <span className="protected-text">
      {value?.split("\n").map((line, i) => (
        <span key={i}>
          {line}
          <br />
        </span>
      ))}
      {noJs}
    </span>
  );
}

/** Email link that is only assembled in the browser. */
export function ProtectedEmail({ encoded }: { encoded: string }) {
  const value = useDecoded(encoded);
  if (!value) return <span>{noJs}</span>;
  return <a href={`mailto:${value}`}>{value}</a>;
}
