#!/bin/bash

HOST='bconsbd.com'
USER='bcons593'
PASSWD='EX3n:gQC'
LOCAL_DIR='/Client/dist'
REMOTE_DIR='/www'

lftp -f "
open $HOST
user $USER $PASSWD
mirror -R $LOCAL_DIR $REMOTE_DIR
bye
"
