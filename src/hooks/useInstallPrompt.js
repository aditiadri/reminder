import { useState, useEffect } from 'react';

export function useInstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isStandalone = window.navigator.standalone === true;
    setShowPrompt(isIOS && !isStandalone);
  }, []);

  return showPrompt;
}
