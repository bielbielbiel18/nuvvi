"""Check the private preview from its own host without creating a session."""
import argparse
import json
from http.client import HTTPConnection
from html.parser import HTMLParser


class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.files = set()

    def handle_starttag(self, tag, attrs):
        props = dict(attrs)
        path = props.get("src") if tag == "script" else props.get("href") if tag == "link" else None
        if path and path.startswith("/assets/") and path.endswith((".js", ".css")):
            self.files.add(path)


def verify(port):
    def fetch(path, mime):
        connection = HTTPConnection("127.0.0.1", port, timeout=8)
        try:
            connection.request("GET", path)
            response = connection.getresponse()
            data = response.read()
            if response.status != 200 or mime not in response.getheader("Content-Type", "") or not data:
                raise SystemExit(f"Falha em {path} (HTTP {response.status}).")
            return data
        finally:
            connection.close()

    status = json.loads(fetch("/api/health", "application/json"))
    if status.get("status") != "ok" or status.get("mode") != "demo" or status.get("external_integrations") is not False:
        raise SystemExit("Modo de demonstração não confirmado.")
    assets = Assets()
    for path in ["/", "/comecar", "/pronto", "/privacidade"]:
        assets.feed(fetch(path, "text/html").decode("utf8"))
    if not any(path.endswith(".js") for path in assets.files):
        raise SystemExit("Bundle de entrada ausente.")
    for path in sorted(assets.files):
        fetch(path, "javascript" if path.endswith(".js") else "text/css")
    print(f"Demonstração OK na porta {port}. API, 4 páginas e {len(assets.files)} arquivos de entrada disponíveis.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=3000)
    verify(parser.parse_args().port)
