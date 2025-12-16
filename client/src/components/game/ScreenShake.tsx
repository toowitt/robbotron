import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { create } from "zustand";

interface ShakeState {
  intensity: number;
  duration: number;
  startTime: number;
  triggerShake: (intensity: number, duration?: number) => void;
}

export const useScreenShake = create<ShakeState>((set) => ({
  intensity: 0,
  duration: 0,
  startTime: 0,
  
  triggerShake: (intensity, duration = 0.15) => {
    set({
      intensity,
      duration,
      startTime: Date.now(),
    });
  },
}));

export function ScreenShake() {
  const { camera } = useThree();
  const basePosition = useRef({ x: 0, y: 0 });
  const lastStartTime = useRef(0);
  const wasShaking = useRef(false);

  useFrame(() => {
    const state = useScreenShake.getState();
    const elapsed = (Date.now() - state.startTime) / 1000;
    const isShaking = elapsed < state.duration && state.intensity > 0;
    
    if (state.startTime !== lastStartTime.current && state.startTime > 0) {
      basePosition.current = {
        x: wasShaking.current ? basePosition.current.x : camera.position.x,
        y: wasShaking.current ? basePosition.current.y : camera.position.y,
      };
      lastStartTime.current = state.startTime;
    }
    
    if (isShaking) {
      const decay = 1 - (elapsed / state.duration);
      const shakeX = (Math.random() - 0.5) * state.intensity * decay;
      const shakeY = (Math.random() - 0.5) * state.intensity * decay;
      
      camera.position.x = basePosition.current.x + shakeX;
      camera.position.y = basePosition.current.y + shakeY;
      wasShaking.current = true;
    } else if (wasShaking.current) {
      camera.position.x = basePosition.current.x;
      camera.position.y = basePosition.current.y;
      wasShaking.current = false;
    }
  });

  return null;
}
