import { WebsocketBuilder } from "websocket-ts";
import { environment } from "../../environments/environment";
import { GAME_EVENTS } from "../common/events";

let ws: any = null;
let events: Set<any>;
let retry: boolean = true;

const initListeners = () => 
{
    events = Object.values(GAME_EVENTS).reduce((pa: any, ca: any) => 
    {
        pa[ca] = new Set();
        return pa;
    }, {});
};

initListeners();


export const addObjecthandler = (event, handler) => 
{
    events[event].add(handler);
};


export async function initWebSocket() 
{
    retry = true;
    return new Promise((resolve) => 
    {
        ws = new WebsocketBuilder(environment.WS_BASE_URL);
        ws = new WebsocketBuilder(environment.WS_BASE_URL)
            .onOpen((i, ev) => 
            {
                console.log("WebSocket is connected");
                resolve(true);
            })
            .onClose((i, ev) =>
            {
                console.log("WebSocket failed to connect!");
                if (retry) 
                {
                    resolve(initWebSocket());
                }
            })
            .onError((i, ev) =>
            {
                console.log("error");
            })
            .onMessage((i, msg) =>
            {
                try 
                {
                    const data = JSON.parse(msg.data);
                    events[data.event].forEach((h) => h(data.data));
                } 
                catch (e) 
                {
                    console.log(msg, e);
                }
            })
            .onRetry((i, ev) => 
            {
                console.log("retry");
            })
            .build();
    });
}


export const disconnectWs = () =>
{
    retry = false;
    ws.close();
};


export const notifyServer = (event: GAME_EVENTS, data: any) =>
{
    ws.send
    (
        JSON.stringify
        ({
            event: event,
            data: data,
        })
    );
};
