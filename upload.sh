#!/bin/bash

HOST=bconsbd.com
USER=${{ secrets.FTP_USER }}
PASSWD=${{ secrets.FTP_PASS }}
LOCAL_DIR='/Client/dist'
REMOTE_DIR='/www'

lftp -f "
open $HOST
user $USER $PASSWD
mirror -R $LOCAL_DIR $REMOTE_DIR
bye
"
