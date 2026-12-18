import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { io, Socket } from "socket.io-client";

const URL = "http://localhost:3000";

const Room = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [socket, setSocket] = useState<null | Socket>(null);

  const name = searchParams.get("name");

  useEffect(() => {
    const socket = io(URL, {
      autoConnect: false,
    });
    socket.on("send-offer", ({ roomId }) => {
      alert("Send offer please");
      socket.emit("offer", {
        sdp: "",
        roomId,
      });
    });

    socket.on("offer", ({ roomId, offer }) => {
      alert("send answer please");
      socket.emit("answer", {
        roomId,
        sdp: "",
      });
    });

    socket.on("answer", ({ roomId, answer }) => {
      alert("connection done");
    });
  }, [name]);

  return <div>hi {name}</div>;
};

export default Room;
