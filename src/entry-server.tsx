/**
 * [INPUT]: depends on App from ./App; depends on renderToPipeableStream from react-dom/server and StaticRouter from react-router-dom
 * [OUTPUT]: exports render(url), which resolves to the complete HTML of one route
 * [POS]: the build-time counterpart of main.tsx. scripts/prerender.mjs calls it. It never runs in the browser.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import { StrictMode } from "react";
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";

import App from "./App.tsx";

export const render = (url: string): Promise<string> =>
  new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    const sink = new Writable({
      write(chunk, _encoding, done) {
        chunks.push(Buffer.from(chunk));
        done();
      },
      final(done) {
        resolve(Buffer.concat(chunks).toString("utf8"));
        done();
      },
    });
    // onAllReady waits for lazy pages, so the HTML holds the page and not the loading fallback.
    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </StrictMode>,
      { onAllReady: () => pipe(sink), onError: reject, onShellError: reject }
    );
  });
