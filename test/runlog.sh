#!/bin/bash
cd ~/majapahit-war-extinction
source test/env.sh
node test/playtest2.mjs > /tmp/pt2.log 2>&1
echo "EXIT=$?" >> /tmp/pt2.log
