// src/hooks/useSmoothOverlay.js
import { useEffect, useState } from "react";

export function useSmoothOverlay(isOpen, duration = 300) {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let raf1 = null;
    let raf2 = null;
    let timer = null;

    if (isOpen) {
      setShouldRender(true);
      setIsVisible(false);

      // إطاران متتاليان لضمان رسم الحالة الأولية قبل بدء أنيميشن الفتح
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
    } else {
      // بدء أنيميشن الإغلاق فوراً، ثم إزالة العنصر بعد انتهاء المدة
      setIsVisible(false);
      timer = setTimeout(() => {
        setShouldRender(false);
      }, duration);
    }

    return () => {
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      if (timer) clearTimeout(timer);
    };
  }, [isOpen, duration]);

  return { shouldRender, isVisible };
}