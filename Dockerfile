ARG MVIEWER_TAG=v4.2

FROM mviewer/mviewer:${MVIEWER_TAG}

COPY megalis-services/ /usr/share/nginx/html/apps/
