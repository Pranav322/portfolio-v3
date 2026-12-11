import { motion } from 'framer-motion';
import { createContext, useContext, useRef, useState, useEffect } from 'react';
import { Resizable } from 're-resizable';
import { useDragControls } from 'framer-motion';
import { ErrorBoundary } from 'react-error-boundary';

/** Lets a window's title bar start a drag; the rest of the window doesn't drag. */
const WindowDragContext = createContext<(e: React.PointerEvent) => void>(() => {});
export const useWindowDrag = () => useContext(WindowDragContext);

function WindowCrashed({ onClose }: { onClose: () => void }) {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-3 p-6 text-center bg-os-bg">
      <p className="text-[13px] text-ink-2">This window ran into a problem</p>
      <button
        onClick={onClose}
        className="h-8 rounded-lg border border-line px-3 text-[13px] text-ink-1 hover:bg-os-raised transition-colors"
      >
        Close
      </button>
    </div>
  );
}

// Hook to detect mobile devices
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return isMobile;
};

interface WindowWrapperProps {
  children: React.ReactNode;
  isMaximized: boolean;
  onClose: () => void;
  initialWidth?: number;
  initialHeight?: number;
}

export function WindowWrapper({
  children,
  isMaximized,
  onClose,
  initialWidth = 800,
  initialHeight = 600,
}: WindowWrapperProps) {
  const isMobile = useIsMobile();
  const [position, setPosition] = useState({
    x: window.innerWidth / 2 - initialWidth / 2,
    y: window.innerHeight / 2 - initialHeight / 2,
  });
  const [size, setSize] = useState({ width: initialWidth, height: initialHeight });
  const windowRef = useRef<HTMLDivElement>(null);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();

  // Force fullscreen on mobile
  const shouldBeFullscreen = isMobile || isMaximized;

  const handleDragEnd = (_event: unknown, info: { delta: { x: number; y: number } }) => {
    if (!windowRef.current) return;

    const windowWidth = windowRef.current.offsetWidth;
    const windowHeight = windowRef.current.offsetHeight;

    const newX = Math.min(Math.max(0, position.x + info.delta.x), window.innerWidth - windowWidth);
    const newY = Math.min(
      Math.max(0, position.y + info.delta.y),
      window.innerHeight - windowHeight
    );

    setPosition({ x: newX, y: newY });
  };

  useEffect(() => {
    const handleResize = () => {
      if (windowRef.current && !isMobile) {
        const rect = windowRef.current.getBoundingClientRect();
        setPosition(prev => ({
          x: Math.min(prev.x, window.innerWidth - rect.width),
          y: Math.min(prev.y, window.innerHeight - rect.height),
        }));
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobile]);

  const startDrag = (e: React.PointerEvent) => {
    if (!shouldBeFullscreen) dragControls.start(e);
  };

  const guarded = (
    <WindowDragContext.Provider value={startDrag}>
      <ErrorBoundary fallback={<WindowCrashed onClose={onClose} />}>{children}</ErrorBoundary>
    </WindowDragContext.Provider>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50"
    >
      <div className="absolute inset-0 bg-black/15" onClick={onClose} />

      <div ref={constraintsRef} className="absolute inset-0">
        <motion.div
          ref={windowRef}
          initial={{ opacity: 0, scale: isMobile ? 1 : 0.985 }}
          animate={{
            opacity: 1,
            scale: 1,
            x: shouldBeFullscreen ? 0 : position.x,
            y: shouldBeFullscreen ? 0 : position.y,
            top: shouldBeFullscreen ? 0 : undefined,
            left: shouldBeFullscreen ? 0 : undefined,
            width: shouldBeFullscreen ? '100vw' : size.width,
            height: shouldBeFullscreen ? '100vh' : size.height,
          }}
          transition={
            shouldBeFullscreen
              ? { duration: 0 }
              : {
                  opacity: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
                  scale: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                  x: { duration: 0 },
                  y: { duration: 0 },
                }
          }
          drag={!shouldBeFullscreen}
          dragControls={dragControls}
          dragListener={false}
          dragConstraints={constraintsRef}
          dragMomentum={false}
          dragElastic={0}
          onDragEnd={handleDragEnd}
          className={`absolute box-border bg-os-bg/90 backdrop-blur-2xl backdrop-saturate-150 overflow-hidden border border-line ${
            shouldBeFullscreen ? 'rounded-none' : 'rounded-[14px]'
          }`}
          style={{
            boxShadow: shouldBeFullscreen ? 'none' : '0 24px 48px rgba(0,0,0,0.45)',
            transformOrigin: 'top left',
          }}
        >
          {!shouldBeFullscreen && (
            <Resizable
              size={size}
              onResizeStop={(_e, _direction, _ref, d) => {
                setSize({
                  width: size.width + d.width,
                  height: size.height + d.height,
                });
              }}
              enable={{
                top: true,
                right: true,
                bottom: true,
                left: true,
                topRight: true,
                bottomRight: true,
                bottomLeft: true,
                topLeft: true,
              }}
              minWidth={400}
              minHeight={300}
            >
              {guarded}
            </Resizable>
          )}
          {shouldBeFullscreen && guarded}
        </motion.div>
      </div>
    </motion.div>
  );
}
