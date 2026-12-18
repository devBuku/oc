import { User } from "./UserManager";

let GLOBAL_ROOM_ID = 0;

interface Room {
  user1: User;
  user2: User;
}

export class RoomManager {
  private rooms: Map<string, Room>;

  constructor() {
    this.rooms = new Map<string, Room>();
  }

  createRoom(user1: User, user2: User) {
    const roomId = this.generate();

    this.rooms.set(roomId.toString(), { user1, user2 });

    // Notify User 1 to initiate the WebRTC connection by creating an SDP offer.
    user1.socket.emit("send-offer", {
      roomId,
    });
  }

  // Receives the SDP offer from User 1 and forwards it to User 2.
  onOffer(roomId: string, sdp: string) {
    const user2 = this.rooms.get(roomId)?.user2;

    user2?.socket.emit("offer", {
      sdp,
      roomId,
    });
  }

  // Receives the SDP answer from User 2 and forwards it to User 1.
  onAnswer(roomId: string, sdp: string) {
    const user1 = this.rooms.get(roomId)?.user1;

    user1?.socket.emit("answer", {
      sdp,
      roomId,
    });
  }

  // Generates a unique room ID (within this server process).
  generate() {
    return GLOBAL_ROOM_ID++;
  }
}
