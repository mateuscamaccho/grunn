import { describe, expect, it } from "vitest";
import { Api } from "../src";

describe("Api", () => {
    describe("1xx - Informational", () => {
        it("should return 100", () => {
            const response = Api.informational.continue();
            expect(response.status).toBe(100);
            expect(response.success).toBe(true);
            expect(response.message).toBe("continue");
        });

        it("should return 101", () => {
            const response = Api.informational.switchingProtocols();
            expect(response.status).toBe(101);
            expect(response.success).toBe(true);
        });

        it("should return 102", () => {
            const response = Api.informational.processing();
            expect(response.status).toBe(102);
            expect(response.success).toBe(true);
        });

        it("should return 103", () => {
            const response = Api.informational.earlyHints();
            expect(response.status).toBe(103);
            expect(response.success).toBe(true);
        });
    });

    describe("2xx - Success", () => {
        it("should return 200 with data", () => {
            const data = { success: true, status: 200 };
            const response = Api.success.ok(data);
            expect(response.status).toBe(200);
            expect(response.success).toBe(true);
            expect(response.data).toEqual(data);
        });

        it("should return 201 with data", () => {
            const data = { success: true, status: 201 };
            const response = Api.success.created(data);
            expect(response.status).toBe(201);
            expect(response.success).toBe(true);
            expect(response.data).toEqual(data);
        });

        it("should return 202", () => {
            const response = Api.success.accepted();
            expect(response.status).toBe(202);
            expect(response.success).toBe(true);
            expect(response.message).toBe("accepted");
        });

        it("should return 203", () => {
            const response = Api.success.nonAuthoritativeInformation();
            expect(response.status).toBe(203);
            expect(response.success).toBe(true);
            expect(response.message).toBe("non-authoritative information");
        });

        it("should return 204", () => {
            const response = Api.success.noContent();
            expect(response.status).toBe(204);
            expect(response.success).toBe(true);
        });

        it("should return 205", () => {
            const response = Api.success.resetContent();
            expect(response.status).toBe(205);
            expect(response.success).toBe(true);
            expect(response.message).toBe("reset content");
        });

        it("should return 206 with data", () => {
            const data = { success: true, status: 206 };
            const response = Api.success.partialContent(data);
            expect(response.status).toBe(206);
            expect(response.success).toBe(true);
            expect(response.data).toEqual(data);
        });

        it("should return 207", () => {
            const response = Api.success.multiStatus();
            expect(response.status).toBe(207);
            expect(response.success).toBe(true);
            expect(response.message).toBe("multi-status");
        });

        it("should return 208", () => {
            const response = Api.success.alreadyReported();
            expect(response.status).toBe(208);
            expect(response.success).toBe(true);
            expect(response.message).toBe("already reported");
        });

        it("should return 226", () => {
            const response = Api.success.imUsed();
            expect(response.status).toBe(226);
            expect(response.success).toBe(true);
            expect(response.message).toBe("im used");
        });
    });

    describe("3xx - Redirect", () => {
        it("should return 300", () => {
            const response = Api.redirect.multipleChoices();
            expect(response.status).toBe(300);
            expect(response.success).toBe(true);
            expect(response.message).toBe("multiple choices");
        });

        it("should return 301", () => {
            const response = Api.redirect.movedPermanently();
            expect(response.status).toBe(301);
            expect(response.success).toBe(true);
            expect(response.message).toBe("moved permanently");
        });

        it("should return 302", () => {
            const response = Api.redirect.found();
            expect(response.status).toBe(302);
            expect(response.success).toBe(true);
            expect(response.message).toBe("found");
        });

        it("should return 303", () => {
            const response = Api.redirect.seeOther();
            expect(response.status).toBe(303);
            expect(response.success).toBe(true);
            expect(response.message).toBe("see other");
        });

        it("should return 304", () => {
            const response = Api.redirect.notModified();
            expect(response.status).toBe(304);
            expect(response.success).toBe(true);
            expect(response.message).toBe("not modified");
        });

        it("should return 307", () => {
            const response = Api.redirect.temporaryRedirect();
            expect(response.status).toBe(307);
            expect(response.success).toBe(true);
            expect(response.message).toBe("temporary redirect");
        });

        it("should return 308", () => {
            const response = Api.redirect.permanentRedirect();
            expect(response.status).toBe(308);
            expect(response.success).toBe(true);
            expect(response.message).toBe("permanent redirect");
        });
    });

    describe("4xx - Client Error", () => {
        it("should return 400", () => {
            const response = Api.clientError.badRequest();
            expect(response.status).toBe(400);
            expect(response.success).toBe(false);
            expect(response.message).toBe("bad request");
        });

        it("should return 401", () => {
            const response = Api.clientError.unauthorized();
            expect(response.status).toBe(401);
            expect(response.success).toBe(false);
            expect(response.message).toBe("unauthorized");
        });

        it("should return 402", () => {
            const response = Api.clientError.paymentRequired();
            expect(response.status).toBe(402);
            expect(response.success).toBe(false);
            expect(response.message).toBe("payment required");
        });

        it("should return 403", () => {
            const response = Api.clientError.forbidden();
            expect(response.status).toBe(403);
            expect(response.success).toBe(false);
            expect(response.message).toBe("forbidden");
        });

        it("should return 404", () => {
            const response = Api.clientError.notFound();
            expect(response.status).toBe(404);
            expect(response.success).toBe(false);
            expect(response.message).toBe("not found");
        });

        it("should return 405", () => {
            const response = Api.clientError.methodNotAllowed();
            expect(response.status).toBe(405);
            expect(response.success).toBe(false);
            expect(response.message).toBe("method not allowed");
        });

        it("should return 406", () => {
            const response = Api.clientError.notAcceptable();
            expect(response.status).toBe(406);
            expect(response.success).toBe(false);
            expect(response.message).toBe("not acceptable");
        });

        it("should return 407", () => {
            const response = Api.clientError.proxyAuthenticationRequired();
            expect(response.status).toBe(407);
            expect(response.success).toBe(false);
            expect(response.message).toBe("proxy authentication required");
        });

        it("should return 408", () => {
            const response = Api.clientError.requestTimeout();
            expect(response.status).toBe(408);
            expect(response.success).toBe(false);
            expect(response.message).toBe("request timeout");
        });

        it("should return 409", () => {
            const response = Api.clientError.conflict();
            expect(response.status).toBe(409);
            expect(response.success).toBe(false);
            expect(response.message).toBe("conflict");
        });

        it("should return 410", () => {
            const response = Api.clientError.gone();
            expect(response.status).toBe(410);
            expect(response.success).toBe(false);
            expect(response.message).toBe("gone");
        });

        it("should return 411", () => {
            const response = Api.clientError.lengthRequired();
            expect(response.status).toBe(411);
            expect(response.success).toBe(false);
            expect(response.message).toBe("length required");
        });

        it("should return 412", () => {
            const response = Api.clientError.preconditionFailed();
            expect(response.status).toBe(412);
            expect(response.success).toBe(false);
            expect(response.message).toBe("precondition failed");
        });

        it("should return 413", () => {
            const response = Api.clientError.payloadTooLarge();
            expect(response.status).toBe(413);
            expect(response.success).toBe(false);
            expect(response.message).toBe("payload too large");
        });

        it("should return 414", () => {
            const response = Api.clientError.uriTooLong();
            expect(response.status).toBe(414);
            expect(response.success).toBe(false);
            expect(response.message).toBe("uri too long");
        });

        it("should return 415", () => {
            const response = Api.clientError.unsupportedMediaType();
            expect(response.status).toBe(415);
            expect(response.success).toBe(false);
            expect(response.message).toBe("unsupported media type");
        });

        it("should return 416", () => {
            const response = Api.clientError.rangeNotSatisfiable();
            expect(response.status).toBe(416);
            expect(response.success).toBe(false);
            expect(response.message).toBe("range not satisfiable");
        });

        it("should return 417", () => {
            const response = Api.clientError.expectationFailed();
            expect(response.status).toBe(417);
            expect(response.success).toBe(false);
            expect(response.message).toBe("expectation failed");
        });

        it("should return 418", () => {
            const response = Api.clientError.imATeapot();
            expect(response.status).toBe(418);
            expect(response.success).toBe(false);
            expect(response.message).toBe("i'm a teapot");
        });

        it("should return 421", () => {
            const response = Api.clientError.misdirectedRequest();
            expect(response.status).toBe(421);
            expect(response.success).toBe(false);
            expect(response.message).toBe("misdirected request");
        });

        it("should return 422", () => {
            const response = Api.clientError.unprocessableEntity();
            expect(response.status).toBe(422);
            expect(response.success).toBe(false);
            expect(response.message).toBe("unprocessable entity");
        });

        it("should return 423", () => {
            const response = Api.clientError.locked();
            expect(response.status).toBe(423);
            expect(response.success).toBe(false);
            expect(response.message).toBe("locked");
        });

        it("should return 424", () => {
            const response = Api.clientError.failedDependency();
            expect(response.status).toBe(424);
            expect(response.success).toBe(false);
            expect(response.message).toBe("failed dependency");
        });

        it("should return 425", () => {
            const response = Api.clientError.tooEarly();
            expect(response.status).toBe(425);
            expect(response.success).toBe(false);
            expect(response.message).toBe("too early");
        });

        it("should return 426", () => {
            const response = Api.clientError.upgradeRequired();
            expect(response.status).toBe(426);
            expect(response.success).toBe(false);
            expect(response.message).toBe("upgrade required");
        });

        it("should return 428", () => {
            const response = Api.clientError.preconditionRequired();
            expect(response.status).toBe(428);
            expect(response.success).toBe(false);
            expect(response.message).toBe("precondition required");
        });

        it("should return 429", () => {
            const response = Api.clientError.tooManyRequests();
            expect(response.status).toBe(429);
            expect(response.success).toBe(false);
            expect(response.message).toBe("too many requests");
        });

        it("should return 431", () => {
            const response = Api.clientError.requestHeaderFieldsTooLarge();
            expect(response.status).toBe(431);
            expect(response.success).toBe(false);
            expect(response.message).toBe("request header fields too large");
        });

        it("should return 451", () => {
            const response = Api.clientError.unavailableForLegalReasons();
            expect(response.status).toBe(451);
            expect(response.success).toBe(false);
            expect(response.message).toBe("unavailable for legal reasons");
        });
    });

    describe("5xx - Server Error", () => {
        it("should return 500", () => {
            const response = Api.serverError.internalServerError();
            expect(response.status).toBe(500);
            expect(response.success).toBe(false);
            expect(response.message).toBe("internal server error");
        });

        it("should return 501", () => {
            const response = Api.serverError.notImplemented();
            expect(response.status).toBe(501);
            expect(response.success).toBe(false);
            expect(response.message).toBe("not implemented");
        });

        it("should return 502", () => {
            const response = Api.serverError.badGateway();
            expect(response.status).toBe(502);
            expect(response.success).toBe(false);
            expect(response.message).toBe("bad gateway");
        });

        it("should return 503", () => {
            const response = Api.serverError.serviceUnavailable();
            expect(response.status).toBe(503);
            expect(response.success).toBe(false);
            expect(response.message).toBe("service unavailable");
        });

        it("should return 504", () => {
            const response = Api.serverError.gatewayTimeout();
            expect(response.status).toBe(504);
            expect(response.success).toBe(false);
            expect(response.message).toBe("gateway timeout");
        });

        it("should return 505", () => {
            const response = Api.serverError.httpVersionNotSupported();
            expect(response.status).toBe(505);
            expect(response.success).toBe(false);
            expect(response.message).toBe("http version not supported");
        });

        it("should return 506", () => {
            const response = Api.serverError.variantAlsoNegotiates();
            expect(response.status).toBe(506);
            expect(response.success).toBe(false);
            expect(response.message).toBe("variant also negotiates");
        });

        it("should return 507", () => {
            const response = Api.serverError.insufficientStorage();
            expect(response.status).toBe(507);
            expect(response.success).toBe(false);
            expect(response.message).toBe("insufficient storage");
        });

        it("should return 508", () => {
            const response = Api.serverError.loopDetected();
            expect(response.status).toBe(508);
            expect(response.success).toBe(false);
            expect(response.message).toBe("loop detected");
        });

        it("should return 510", () => {
            const response = Api.serverError.notExtended();
            expect(response.status).toBe(510);
            expect(response.success).toBe(false);
            expect(response.message).toBe("not extended");
        });

        it("should return 511", () => {
            const response = Api.serverError.networkAuthenticationRequired();
            expect(response.status).toBe(511);
            expect(response.success).toBe(false);
            expect(response.message).toBe("network authentication required");
        });
    });
});
