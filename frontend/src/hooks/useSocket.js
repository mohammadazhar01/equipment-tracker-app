import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL || "http://localhost:5000"

export default function useSocket(setEquipment) {
  const [isConnected, setIsConnected] = useState(false)

  useEffect(() => {
    const socket = io(SOCKET_URL, {
      withCredentials: true,
    })

    socket.on("connect", () => {
      setIsConnected(true)
      console.log("Socket connected:", socket.id)
    })

    socket.on("disconnect", () => {
      setIsConnected(false)
      console.log("Socket disconnected")
    })

    socket.on("connect_error", (error) => {
      setIsConnected(false)
      console.error("Socket connection error:", error.message)
    })

    socket.on("equipment:created", (payload) => {
      const newEquipment =
        payload.equipment ?? payload.data ?? payload

      if (!newEquipment?._id) return

      setEquipment((prev) => [
        newEquipment,
        ...prev.filter((item) => item._id !== newEquipment._id),
      ])
    })

    socket.on("equipment:updated", (payload) => {
      const updatedEquipment =
        payload.equipment ?? payload.data ?? payload;

      if (!updatedEquipment?._id) return;

      setEquipment((prev) =>
        prev.map((item) =>
          item._id === updatedEquipment._id
            ? updatedEquipment
            : item
        )
      )
    })

    socket.on("equipment:deleted", (payload) => {
      const deletedId =
        typeof payload === "string"
          ? payload
          : payload?._id ??
            payload?.id ??
            payload?.equipmentId ??
            payload?.equipment?._id;

      if (!deletedId) return

      setEquipment((prev) =>
        prev.filter((item) => item._id !== deletedId)
      )
    })

    return () => {
      socket.disconnect()
    };
  }, [setEquipment])

  return isConnected
}