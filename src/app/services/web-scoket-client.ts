import {WebsocketBuilder} from 'websocket-ts';
import { environment } from '../../environments/environment';
import { GAME_EVENTS } from '../../app/common/events';

const ws = new WebsocketBuilder(environment.WS_BASE_URL)
    .onOpen((i, ev) => { console.log("opened") })
    .onClose((i, ev) => { console.log("closed") })
    .onError((i, ev) => { console.log("error") })
    .onMessage((i, ev) => { console.log("message"); console.log(ev.data) })
    .onRetry((i, ev) => { console.log("retry") })
    .build();

export const notifyServer = (event: GAME_EVENTS, data: any) => {
  ws.send(JSON.stringify({
    event: event,
    data: data
  }));
};