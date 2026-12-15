Put your background video here, named background.webm (or change the path in html/config.js).

FiveM cannot play H.264 (.mp4). Convert your video to WebM (VP9), for example with ffmpeg:
  ffmpeg -i my_video.mp4 -c:v libvpx-vp9 -b:v 2.5M -an -vf "scale=1920:-2" -row-mt 1 background.webm

Keep it short and light (a few MB): every player downloads it when connecting.
If the file is missing, an animated background is shown instead.