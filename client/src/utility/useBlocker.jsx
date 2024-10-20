import { useEffect } from 'react';
import { useBlocker as useReactRouterBlocker } from 'react-router-dom';

function useBlockerHook(blocker, when) {
  useEffect(() => {
    if (!when) return;

    const unblock = useReactRouterBlocker((tx) => {
      const autoUnblockingTx = {
        ...tx,
        retry() {
          unblock();
          tx.retry();
        },
      };

      blocker(autoUnblockingTx);
    });

    return unblock;
  }, [blocker, when]);
}

export default useBlockerHook;
