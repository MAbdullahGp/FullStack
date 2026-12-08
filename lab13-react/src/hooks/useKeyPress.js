import { useEffect, useRef } from 'react';

// Calls handler when targetKey is pressed outside text inputs/selects.
// Parameters: targetKey (string), handler (function). Returns: void.
export function useKeyPress(targetKey, handler) {
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const tag = event.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        return;
      }
      if (event.key.toLowerCase() === targetKey.toLowerCase()) {
        event.preventDefault();
        handlerRef.current?.(event);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [targetKey]);
}
