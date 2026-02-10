import { io } from "socket.io-client";
import { useEffect } from "react";

const SERVER = "localhost:3000";

export function useWebSocket(url: string = SERVER) {
  useEffect(() => {
    const socket = io(url, {
      withCredentials: true,
      transports: ["websocket"],
    });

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
}
