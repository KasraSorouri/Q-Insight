import { io, Socket } from 'socket.io-client';
import { server_url } from '../configs/config';

export const socket: Socket = io(server_url, {
  autoConnect: true,
  transports: ['websocket'],
});
