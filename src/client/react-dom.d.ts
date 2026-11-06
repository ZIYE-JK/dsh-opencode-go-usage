/**
 * Minimal ambient declaration for the one `react-dom` export this plugin uses.
 *
 * The client bundle never ships react-dom: the DSH shell seeds it into the
 * loader module table (the web frontend builds `"react-dom": <module>` next to
 * `react` and `react/jsx-runtime`), so `require('react-dom')` is answered at
 * runtime by the host shell. This repository does not install
 * `@types/react-dom` (react-dom is a platform module, not a build dependency),
 * so the single `createPortal` signature the composer dock needs is declared
 * here instead of pulling a type-only package into the build.
 * @module dsh-ocgo-usage/client/react-dom
 */

declare module 'react-dom' {
  import type { ReactNode, ReactPortal } from 'react'

  /**
   * Render `children` into another DOM container while keeping the React tree
   * (context, event bubbling) intact.
   * @param children - the React subtree to portal.
   * @param container - the DOM node that receives it.
   * @param key - optional reconciliation key of the portal itself.
   * @returns the portal descriptor React renders at the container's position.
   */
  export function createPortal(
    children: ReactNode,
    container: Element | DocumentFragment,
    key?: string | null,
  ): ReactPortal
}
