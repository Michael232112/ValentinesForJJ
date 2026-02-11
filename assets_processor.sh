#!/usr/bin/env bash
set -euo pipefail

VIDEO_INPUT="my baby assets/vid of with baby.mp4"
PHOTO_INPUT="me.JPG"
GIF_OUTPUT="yes_moment.gif"
PHOTO_OUTPUT="me_cropped.jpg"

if ! command -v ffmpeg >/dev/null 2>&1; then
    echo "ffmpeg is required to convert the video to a GIF."
    exit 1
fi

if ! command -v magick >/dev/null 2>&1; then
    echo "ImageMagick (magick) is required to crop the photo."
    exit 1
fi

ffmpeg -y -i "$VIDEO_INPUT" \
    -vf "fps=15,scale=480:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" \
    "$GIF_OUTPUT"

magick "$PHOTO_INPUT" \
    -resize 1000x1250^ \
    -gravity center \
    -crop 1000x1250+0+0 \
    -strip \
    "$PHOTO_OUTPUT"

echo "Created $GIF_OUTPUT and $PHOTO_OUTPUT"
