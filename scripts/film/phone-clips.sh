#!/bin/sh
# Cuts the field app's simulator recordings into the clips the site and the film play. README, "The field app's
# recordings". The raw takes are in scripts/film/a/phone-raw/ (not in git): ios-take1.mov from the iPhone simulator
# (1206×2622), android-take1.mp4, -take2.mp4 and -take3.mp4 from the Pixel emulator (1080×2424).
#   sh scripts/film/phone-clips.sh            both phones
#   sh scripts/film/phone-clips.sh ios        one of them (ios or android)
# Needs ffmpeg and cwebp. Each clip is written twice: for the site, public/media/app/<os>-<name>.mp4 with a poster (.webp), and for the
# storyboard, scripts/film/a/phone-<os>-<name>.mp4 with every frame a keyframe so it can be seeked frame by frame.
set -e
here=$(cd "$(dirname "$0")" && pwd)
raw="$here/a/phone-raw"
site="$here/../../public/media/app"
only=${1:-}
mkdir -p "$site"

# steady <source>: a simulator writes a frame only when the screen changes, so a take is mostly gaps, and a cut that
# opens or closes on a still screen comes out the wrong length. The take is first written out at a steady thirty frames
# a second, once, beside the take itself, with its last frame held two seconds more, and every cut is made from that. +igndts: the iPhone simulator's file carries
# decoding times that run far behind what is shown, and ffmpeg, left to itself, times some frames by those and puts
# them tens of seconds out of place.
steady() {
	if [ ! -f "$raw/steady-$1.mp4" ] || [ "$raw/$1" -nt "$raw/steady-$1.mp4" ]; then
		ffmpeg -y -loglevel error -fflags +igndts -i "$raw/$1" -vf "fps=30,tpad=stop_mode=clone:stop_duration=2" -an -c:v libx264 -preset fast -crf 10 -pix_fmt yuv420p "$raw/steady-$1.mp4"
	fi
}

# cut <os> <name> <source> <width:height> <start> <end> [<start> <end> …]: the pieces, joined in order.
cut() {
	os=$1; name=$2; src=$3; size=$4; shift 4
	if [ -n "$only" ] && [ "$only" != "$os" ]; then return 0; fi
	steady "$src"
	parts=""; n=0; inputs=""
	while [ $# -gt 0 ]; do
		inputs="$inputs -ss $1 -to $2 -i $raw/steady-$src.mp4"
		parts="$parts[$n:v]"
		n=$((n + 1)); shift 2
	done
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
# The simulator is driven one gesture at a time, with a wait after each, so every moment is its gestures joined and the
# waits between them left out. A cut falls where the screen is still, so the join does not show.
cut ios today     ios-take1.mov $I 9.0 12.6 22.6 26.6
cut ios job       ios-take1.mov $I 72.2 80.2 88.2 93.2
cut ios checklist ios-take1.mov $I 111.6 116.8 124.0 126.9 142.7 144.8 152.2 157.6
cut ios photos    ios-take1.mov $I 192.6 196.3 208.5 211.2 223.2 225.4 235.1 237.6
cut ios schedule  ios-take1.mov $I 318.6 323.9 331.0 335.9
cut ios hours     ios-take1.mov $I 358.9 365.4 375.0 381.5

# Pixel 10a emulator, 1080×2424: the screen at 540×1212.
A=540:1212
cut android today     android-take1.mp4 $A 3.0 9.2
cut android job       android-take3.mp4 $A 6.3 14.5
cut android checklist android-take2.mp4 $A 5.7 12.4 13.6 15.4 18.6 23.6
cut android photos    android-take3.mp4 $A 16.6 27.6
cut android schedule  android-take1.mp4 $A 61.4 68.2 69.4 71.9 74.1 77.6
cut android hours     android-take1.mp4 $A 82.6 92.4
ls -la "$site"
