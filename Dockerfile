ARG MVIEWER_TAG_DIGEST=v4.3@sha256:1a1ed8f83584932462d9c4e5776e9b798cf99358a3c61afa851753ce783164b7

FROM mviewer/mviewer:${MVIEWER_TAG_DIGEST}

COPY megalis-services/ /usr/share/nginx/html/apps/megalis-services/
COPY megalis-services/config.xml /usr/share/nginx/html/apps/default.xml
