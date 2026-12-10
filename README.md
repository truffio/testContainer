# testContainer

A minimal static app (vanilla HTML/JS) served by nginx in a container: it shows "Hello World" and a button that reverses the text on each click.

## Deploy to a VPS

On the VPS (with Docker, the compose plugin, and Traefik running on the external `proxy` Docker network with a `letsencrypt` cert resolver):

```sh
git clone https://github.com/truffio/testContainer.git
cd testContainer
docker compose up -d --build
```

The app is then served by Traefik at https://hello.parjupiter.cloud (HTTP redirects to HTTPS). To update after pushing changes:

```sh
git pull && docker compose up -d --build
```
