import { informational } from "./responses/1xx-informational";
import { success } from "./responses/2xx-success";
import { redirect } from "./responses/3xx-redirect";
import { clientError } from "./responses/4xx-client-error";
import { serverError } from "./responses/5xx-server-error";

export const Api = {
    informational,
    success,
    redirect,
    clientError,
    serverError
};