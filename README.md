# testContainer

A minimal static app (vanilla HTML/JS) served by nginx in a container: it shows "Hello World" and a button that reverses the text on each click.

## Run locally

```sh
docker compose up -d --build
# open http://localhost:8080
```

## Deploy to a VPS

On the VPS (with Docker and the compose plugin installed):

```sh
git clone https://github.com/truffio/testContainer.git
cd testContainer
docker compose up -d --build
```

The app is then served on port 8080. To update after pushing changes:

```sh
git pull && docker compose up -d --build
```
