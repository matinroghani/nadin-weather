
import { useRef, useState } from "react";
import type { MouseEvent } from "react";

export default function useDrag() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);

  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;

    const slider = sliderRef.current;
    if (!slider) return;

    setIsDragging(true);

    startX.current = e.clientX;
    scrollLeft.current = slider.scrollLeft;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const slider = sliderRef.current;

    if (!isDragging || !slider) return;

    e.preventDefault();

    const distance = e.clientX - startX.current;

    slider.scrollLeft = scrollLeft.current - distance;
  };

  const stopDragging = () => {
    setIsDragging(false);
  };

  return {
    sliderRef,
    isDragging,
    dragHandlers: {
      onMouseDown: handleMouseDown,
      onMouseMove: handleMouseMove,
      onMouseUp: stopDragging,
      onMouseLeave: stopDragging,
      onDragStart: (e: React.DragEvent<HTMLDivElement>) =>
        e.preventDefault(),
    },
  };
}
