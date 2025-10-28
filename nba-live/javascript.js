vPlayer = videojs('my_video', {
  techOrder: ["html5", "youtube"],
  autoplay: false,
  sources: [{
    type: "video/mp4",
    src: "https://clips.vorwaerts-gmbh.de/big_buck_bunny.mp4"
  }]
});
vPlayer.on('playing', function(e) {
  $("#info").html("playing...<br>url: " + vPlayer.currentSrc() + "<br>type:" + vPlayer.currentType());
});

var vids = [{
    type: "video/mp4",
    src: "https://clips.vorwaerts-gmbh.de/big_buck_bunny.mp4"
  },
  {
    type: "video/mp4",
    src: "https://vjs.zencdn.net/v/oceans.mp4"
  },
  {
    type: "video/youtube",
    src: "https://www.youtube.com/watch?v=kkGeOWYOFoA"
  }
];

playVideo = function(n) {
  vPlayer.src(vids[n]);
  vPlayer.play();
}
