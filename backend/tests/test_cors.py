import unittest

from starlette.datastructures import Headers
from starlette.middleware.cors import CORSMiddleware

from api.cors import frontend_cors_options


class FrontendCorsTests(unittest.TestCase):
    def test_configured_frontend_can_post_json(self) -> None:
        origin = "http://localhost:3000"
        middleware = CORSMiddleware(lambda *_: None, **frontend_cors_options(origin))
        request_headers = Headers(
            {
                "Origin": origin,
                "Access-Control-Request-Method": "POST",
                "Access-Control-Request-Headers": "content-type",
            }
        )
        response = middleware.preflight_response(request_headers)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers["access-control-allow-origin"], origin)
        self.assertIn("POST", response.headers["access-control-allow-methods"])
        self.assertIn("content-type", response.headers["access-control-allow-headers"].lower())


if __name__ == "__main__":
    unittest.main()
