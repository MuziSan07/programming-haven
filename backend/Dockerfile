# Programmers Heaven API (FastAPI) with the toolchains the code runner needs.
FROM node:22-trixie-slim AS node

FROM python:3.12-slim-trixie

ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PIP_NO_CACHE_DIR=1 PIP_DISABLE_PIP_VERSION_CHECK=1

# Java, C++ and Go for submissions; Node.js is copied from the official image.
RUN apt-get update \
    && apt-get install -y --no-install-recommends openjdk-21-jdk-headless g++ golang-go tini \
    && rm -rf /var/lib/apt/lists/*
COPY --from=node /usr/local/bin/node /usr/local/bin/node

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt "psycopg[binary]>=3.2"

COPY app ./app

# Submitted code runs as this user. The API itself runs as root inside the container (with almost
# every capability dropped by Compose) only so it can switch to "runner" for each run: submissions
# then cannot read the API's secrets through /proc, the uploads, or the database password.
RUN useradd --system --no-create-home --shell /usr/sbin/nologin runner \
    && mkdir -p /data/uploads/books /data/uploads/resumes /app/.cache \
    && chmod 700 /data
ENV RUN_AS_USER=runner \
    BOOKS_DIR=/data/uploads/books \
    RESUMES_DIR=/data/uploads/resumes

EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/api/health', timeout=4)"
ENTRYPOINT ["tini", "--"]
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--proxy-headers", "--forwarded-allow-ips", "*"]
