// import {
//   WebSocketGateway,
//   SubscribeMessage,
//   OnGatewayConnection,
//   OnGatewayDisconnect,
//   MessageBody,
//   ConnectedSocket,
//   WebSocketServer,
// } from '@nestjs/websockets';
// import { Server, Socket } from 'socket.io';
// import { WingoService } from './wingo.service';

// @WebSocketGateway({
//   cors: {
//     origin: ['http://localhost:5173'],
//     methods: ['GET', 'POST'],
//     credentials: true,
//   },
// })
// export class WingoGateway implements OnGatewayConnection, OnGatewayDisconnect {
//   @WebSocketServer()
//   server: Server;

//   constructor(private readonly wingoService: WingoService) {}

//   afterInit() {
//     this.wingoService.setSocketServer(this.server);
//   }

//   handleConnection(client: Socket) {
//     console.log(`User connected: ${client.id}`);
//   }

//   handleDisconnect(client: Socket) {
//     console.log(`User disconnected: ${client.id}`);
//   }

//   @SubscribeMessage('wingo-bet')
//   handleBet(
//     @MessageBody() data: { duration: number; period: string },
//     @ConnectedSocket() client: Socket,
//   ) {
//     this.wingoService.addBet(data.duration, client.id, data.period);
//   }
// }

import {
  WebSocketGateway,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketServer,
  MessageBody,
  ConnectedSocket,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { WingoService } from './wingo.service';

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:5173'], 
    methods: ['GET', 'POST'],
    credentials: true,
  },
})
export class WingoGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  constructor(private readonly wingoService: WingoService) {}

  /**
   * Called once after server starts and WebSocketGateway is initialized
   */
  afterInit() {
    console.log('✅ WebSocket Gateway initialized');
    this.wingoService.setSocketServer(this.server);
  }

  /**
   * Called every time a client connects
   */
  handleConnection(client: Socket) {
    console.log(`🟢 Client connected: ${client.id}`);
    this.wingoService.sendInitialStateToClient(client); // ✅ Emit current timer state to new client
  }

  /**
   * Called when a client disconnects
   */
  handleDisconnect(client: Socket) {
    console.log(`🔴 Client disconnected: ${client.id}`);
    // You may add cleanup logic here if needed
  }

  /**
   * Handles betting events from clients
   */
  @SubscribeMessage('wingo-bet')
  handleBet(
    @MessageBody()
    data: {
      duration: number;
      betNumber: number;
      totalAmount: number;
      userId: string;
      period: string;
    },
    @ConnectedSocket() client: Socket,
  ) {
    console.log('🔁 Bet received from socket:', data);

    return this.wingoService.addBet(
      data.duration,
      data.betNumber,
      data.userId,
      data.period,
      data.totalAmount, // ✅ make sure to include this
    );
  }

  // @SubscribeMessage('wingo-bet')
  // async handleBet(
  //   @MessageBody()
  //   data: {
  //     duration: number;
  //     betNumber: number;
  //     totalAmount: number;
  //     userId: string;
  //     period: string;
  //   },
  //   @ConnectedSocket() client: Socket,
  // ) {
  //   try {
  //     await this.wingoService.addBet(
  //       data.duration,
  //       data.betNumber,
  //       data.userId,
  //       data.period,
  //       data.totalAmount,
  //     );

  //     client.emit('bet-success', {
  //       message: 'Bet placed successfully!',
  //       data,
  //     });
  //   } catch (err) {
  //     client.emit('bet-failure', {
  //       message: 'Failed to place bet',
  //       error: err.message,
  //     });
  //   }
  // }
}
