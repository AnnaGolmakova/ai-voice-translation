import { io } from "socket.io-client";
import type { Socket } from "socket.io-client";
import { useCallback, useEffect, useRef } from "react";

const SERVER = "localhost:3000";

export function useWebSocket(url: string = SERVER) {
  const wsRef = useRef<Socket | null>(null);

  useEffect(() => {
    const socket = io(url, {
      withCredentials: true,
      transports: ["websocket"],
    });
    wsRef.current = socket;

    socket.on("connect", () => {
      console.log(socket.id);
    });

    socket.on("disconnect", () => {
      console.log(socket.id);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const send = useCallback((event: string, data?: unknown) => {
    if (wsRef.current?.connected) {
      wsRef.current?.emit(event, data);
      return;
    }
    console.error("Socket is not connected");
  }, []);

  const subscribe = useCallback(
    (event: string, callback: (data: unknown) => void) => {
      if (wsRef.current) {
        wsRef.current.on(event, callback);

        return () => {
          wsRef.current?.off(event, callback);
        };
      }
      return () => {};
    },
    [],
  );

  return { send, subscribe };
}
