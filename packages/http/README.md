# grunn/http

A lightweight, fully-typed library for building consistent HTTP API responses in TypeScript.

---

## Installation

```bash
npm install @grunn/http
```

---

## Overview

`@grunn/http` provides a structured object `Api` organized by HTTP status code groups. Every method returns a typed `ApiResponse` object, making it easy to keep your API responses consistent across your entire application.

```ts
import { Api } from "@grunn/http";

const response = Api.success.ok({ id: 1, name: "Mateus" });
// { success: true, status: 200, data: { id: 1, name: "Mateus" } }
```

---

## Response Shape

All responses follow the `ApiResponse<T>` interface:

```ts
interface ApiResponse<T = unknown> {
    success: boolean;   // true for 1xx, 2xx, 3xx — false for 4xx, 5xx
    status: number;     // HTTP status code
    message?: string;   // human-readable reason phrase
    data?: T;           // response payload
    errors?: ApiError;  // validation/error details
}

interface ApiError {
    field?: string;     // which field caused the error
    message: string;    // what went wrong
}
```

---

## Usage

### 1xx — Informational

```ts
Api.informational.continue()
// { success: true, status: 100, message: "continue" }

Api.informational.switchingProtocols()
// { success: true, status: 101 }

Api.informational.processing()
// { success: true, status: 102 }

Api.informational.earlyHints()
// { success: true, status: 103 }
```

---

### 2xx — Success

```ts
Api.success.ok(data)
// { success: true, status: 200, data }

Api.success.created(data)
// { success: true, status: 201, data }

Api.success.accepted()
// { success: true, status: 202, message: "accepted" }

Api.success.nonAuthoritativeInformation()
// { success: true, status: 203, message: "non-authoritative information" }

Api.success.noContent()
// { success: true, status: 204 }

Api.success.resetContent()
// { success: true, status: 205, message: "reset content" }

Api.success.partialContent(data)
// { success: true, status: 206, data }

Api.success.multiStatus()
// { success: true, status: 207, message: "multi-status" }

Api.success.alreadyReported()
// { success: true, status: 208, message: "already reported" }

Api.success.imUsed()
// { success: true, status: 226, message: "im used" }
```

---

### 3xx — Redirect

```ts
Api.redirect.multipleChoices()
// { success: true, status: 300, message: "multiple choices" }

Api.redirect.movedPermanently()
// { success: true, status: 301, message: "moved permanently" }

Api.redirect.found()
// { success: true, status: 302, message: "found" }

Api.redirect.seeOther()
// { success: true, status: 303, message: "see other" }

Api.redirect.notModified()
// { success: true, status: 304, message: "not modified" }

Api.redirect.temporaryRedirect()
// { success: true, status: 307, message: "temporary redirect" }

Api.redirect.permanentRedirect()
// { success: true, status: 308, message: "permanent redirect" }
```

---

### 4xx — Client Error

```ts
Api.clientError.badRequest()
// { success: false, status: 400, message: "bad request" }

Api.clientError.unauthorized()
// { success: false, status: 401, message: "unauthorized" }

Api.clientError.paymentRequired()
// { success: false, status: 402, message: "payment required" }

Api.clientError.forbidden()
// { success: false, status: 403, message: "forbidden" }

Api.clientError.notFound()
// { success: false, status: 404, message: "not found" }

Api.clientError.methodNotAllowed()
// { success: false, status: 405, message: "method not allowed" }

Api.clientError.notAcceptable()
// { success: false, status: 406, message: "not acceptable" }

Api.clientError.proxyAuthenticationRequired()
// { success: false, status: 407, message: "proxy authentication required" }

Api.clientError.requestTimeout()
// { success: false, status: 408, message: "request timeout" }

Api.clientError.conflict()
// { success: false, status: 409, message: "conflict" }

Api.clientError.gone()
// { success: false, status: 410, message: "gone" }

Api.clientError.lengthRequired()
// { success: false, status: 411, message: "length required" }

Api.clientError.preconditionFailed()
// { success: false, status: 412, message: "precondition failed" }

Api.clientError.payloadTooLarge()
// { success: false, status: 413, message: "payload too large" }

Api.clientError.uriTooLong()
// { success: false, status: 414, message: "uri too long" }

Api.clientError.unsupportedMediaType()
// { success: false, status: 415, message: "unsupported media type" }

Api.clientError.rangeNotSatisfiable()
// { success: false, status: 416, message: "range not satisfiable" }

Api.clientError.expectationFailed()
// { success: false, status: 417, message: "expectation failed" }

Api.clientError.imATeapot()
// { success: false, status: 418, message: "i'm a teapot" }

Api.clientError.misdirectedRequest()
// { success: false, status: 421, message: "misdirected request" }

Api.clientError.unprocessableEntity()
// { success: false, status: 422, message: "unprocessable entity" }

Api.clientError.locked()
// { success: false, status: 423, message: "locked" }

Api.clientError.failedDependency()
// { success: false, status: 424, message: "failed dependency" }

Api.clientError.tooEarly()
// { success: false, status: 425, message: "too early" }

Api.clientError.upgradeRequired()
// { success: false, status: 426, message: "upgrade required" }

Api.clientError.preconditionRequired()
// { success: false, status: 428, message: "precondition required" }

Api.clientError.tooManyRequests()
// { success: false, status: 429, message: "too many requests" }

Api.clientError.requestHeaderFieldsTooLarge()
// { success: false, status: 431, message: "request header fields too large" }

Api.clientError.unavailableForLegalReasons()
// { success: false, status: 451, message: "unavailable for legal reasons" }
```

---

### 5xx — Server Error

```ts
Api.serverError.internalServerError()
// { success: false, status: 500, message: "internal server error" }

Api.serverError.notImplemented()
// { success: false, status: 501, message: "not implemented" }

Api.serverError.badGateway()
// { success: false, status: 502, message: "bad gateway" }

Api.serverError.serviceUnavailable()
// { success: false, status: 503, message: "service unavailable" }

Api.serverError.gatewayTimeout()
// { success: false, status: 504, message: "gateway timeout" }

Api.serverError.httpVersionNotSupported()
// { success: false, status: 505, message: "http version not supported" }

Api.serverError.variantAlsoNegotiates()
// { success: false, status: 506, message: "variant also negotiates" }

Api.serverError.insufficientStorage()
// { success: false, status: 507, message: "insufficient storage" }

Api.serverError.loopDetected()
// { success: false, status: 508, message: "loop detected" }

Api.serverError.notExtended()
// { success: false, status: 510, message: "not extended" }

Api.serverError.networkAuthenticationRequired()
// { success: false, status: 511, message: "network authentication required" }
```

---

## Real-world Examples

### Express

```ts
import express from "express";
import { Api } from "@grunn/http";

const app = express();

app.get("/users/:id", async (req, res) => {
    const user = await db.users.findById(req.params.id);

    if (!user) {
        return res.status(404).json(Api.clientError.notFound());
    }

    return res.status(200).json(Api.success.ok(user));
});

app.post("/users", async (req, res) => {
    const { email } = req.body;

    const exists = await db.users.findByEmail(email);
    if (exists) {
        return res.status(409).json(Api.clientError.conflict());
    }

    const user = await db.users.create(req.body);
    return res.status(201).json(Api.success.created(user));
});
```

### Fastify

```ts
import Fastify from "fastify";
import { Api } from "@grunn/http";

const app = Fastify();

app.get("/products/:id", async (request, reply) => {
    const product = await db.products.findById(request.params.id);

    if (!product) {
        return reply.status(404).send(Api.clientError.notFound());
    }

    return reply.status(200).send(Api.success.ok(product));
});
```

### Hono

```ts
import { Hono } from "hono";
import { Api } from "@grunn/http";

const app = new Hono();

app.delete("/posts/:id", async (c) => {
    const post = await db.posts.findById(c.req.param("id"));

    if (!post) {
        return c.json(Api.clientError.notFound(), 404);
    }

    await db.posts.delete(post.id);
    return c.json(Api.success.noContent(), 204);
});
```

---

## Development

```bash
# build
npm run build

# build in watch mode
npm run dev

# run tests
npm test

# run tests in watch mode
npm run test:watch

# run tests with coverage
npm run test:coverage

# type check
npm run typecheck
```

---

## Requirements

- Node.js >= 22

## License

MIT
