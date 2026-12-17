ARG MVIEWER_TAG_DIGEST=v4.2@sha256:ea9d9ebf0f5441929397c55468d151e74e11cb5767f45ed7cd6e48f8f5c37108

FROM mviewer/mviewer:${MVIEWER_TAG_DIGEST}

COPY megalis-services/ /usr/share/nginx/html/apps/megalis-services/
COPY megalis-services/config.xml /usr/share/nginx/html/apps/default.xml
