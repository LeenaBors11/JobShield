from starlette.responses import JSONResponse


class RequestSizeMiddleware:

    def __init__(
        self,
        app,
        max_size=128 * 1024
    ):

        self.app = app
        self.max_size = max_size


    async def __call__(
        self,
        scope,
        receive,
        send
    ):

        # Apply only to the job analysis endpoint

        if (
            scope["type"] != "http"
            or scope["method"] != "POST"
            or scope["path"].rstrip("/") != "/api/analyze"
        ):

            await self.app(scope, receive, send)
            return


        body = bytearray()

        # Read and measure actual request body

        while True:

            message = await receive()

            if message["type"] == "http.disconnect":
                return

            chunk = message.get("body", b"")

            if len(body) + len(chunk) > self.max_size:

                response = JSONResponse(
                    status_code=413,
                    content={
                        "success": False,
                        "statusCode": 413,
                        "message": (
                            "Request is too large. "
                            "Maximum request size is 128 KB."
                        ),
                        "path": scope["path"]
                    }
                )

                await response(scope, receive, send)
                return

            body.extend(chunk)

            if not message.get("more_body", False):
                break


        body_sent = False

        # Forward the validated body to FastAPI

        async def replay_receive():

            nonlocal body_sent

            if not body_sent:

                body_sent = True

                return {
                    "type": "http.request",
                    "body": bytes(body),
                    "more_body": False
                }

            return await receive()


        await self.app(
            scope,
            replay_receive,
            send
        )