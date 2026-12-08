#!/bin/sh
# Cuts the field app's simulator recordings into the clips the site and the film play. README, "The field app's
# recordings". The raw takes are in scripts/film/a/phone-raw/ (not in git): take1.mov and take2.mov from the iPhone
# simulator (1206×2622), android-take1.mp4 from the Pixel emulator (1080×2424).
#   sh scripts/film/phone-clips.sh
# Needs ffmpeg and cwebp. Each clip is written twice: for the site, public/media/app/<os>-<name>.mp4 with a poster (.webp), and for the
# storyboard, scripts/film/a/phone-<os>-<name>.mp4 with every frame a keyframe so it can be seeked frame by frame.
set -e
here=$(cd "$(dirname "$0")" && pwd)
raw="$here/a/phone-raw"
site="$here/../../public/media/app"
mkdir -p "$site"

# cut <os> <name> <source> <width:height> <start> <end> [<start> <end> …]: the pieces, joined in order.
cut() {
	os=$1; name=$2; src=$3; size=$4; shift 4
	parts=""; n=0; inputs=""
	while [ $# -gt 0 ]; do
		inputs="$inputs -ss $1 -to $2 -i $raw/$src"
		parts="$parts[$n:v]"
		n=$((n + 1)); shift 2
	done
	# A simulator writes a frame only when the screen changes, so a cut that opens on a still screen would start late:
	# start_time=0 holds the first frame from the cut's own start, and every clip begins at zero.
	graph="${parts}concat=n=$n:v=1:a=0,fps=30:start_time=0,scale=$size:flags=lanczos,format=yuv420p[v]"
	# shellcheck disable=SC2086
	ffmpeg -y -loglevel error $inputs -filter_complex "$graph" -map "[v]" -an -c:v libx264 -crf 14 -g 1 "$here/a/phone-$os-$name.mp4"
	master="$here/a/phone-$os-$name.mp4"
	ffmpeg -y -loglevel error -i "$master" -an -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p -movflags +faststart "$site/$os-$name.mp4"
	# The poster is the clip's first frame (cwebp: this ffmpeg has no WebP encoder).
	ffmpeg -y -loglevel error -i "$master" -frames:v 1 "$here/a/phone-$os-$name.png"
	cwebp -quiet -q 82 "$here/a/phone-$os-$name.png" -o "$site/$os-$name.webp"
}

# iPhone 18 Pro simulator, 402×874 points: the screen at 600×1304.
I=600:1304
cut ios today     take1.mov $I 0.9 10.7
cut ios job       take1.mov $I 11.0 24.1
cut ios checklist take2.mov $I 4.0 17.1 19.0 20.6
cut ios photos    take1.mov $I 39.1 47.5
cut ios schedule  take1.mov $I 47.9 57.9
cut ios hours     take1.mov $I 58.3 67.6

# Pixel 10a emulator, 1080×2424: the screen at 540×1212.
A=540:1212
cut android today     android-take1.mp4 $A 0.5 8.9
cut android job       android-take1.mp4 $A 9.4 17.4
cut android checklist android-take1.mp4 $A 17.6 30.8
cut android photos    android-take1.mp4 $A 34.0 43.8
cut android schedule  android-take1.mp4 $A 51.0 65.6
cut android hours     android-take1.mp4 $A 67.7 76.8
ls -la "$site"
