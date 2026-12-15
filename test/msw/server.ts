import { setupServer } from "msw/node";
import { handlers } from "./handlers";

/**
 * The single mock layer (decision 19): MSW intercepts at the network layer so
 * axios, interceptors, and error mapping are exercised for real.
 */
export const server = setupServer(...handlers);
