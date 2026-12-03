let video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");

	video = document.querySelector("#player1");

	video.autoplay = false;
	video.loop = false;

	console.log("Autoplay is set to " + video.autoplay);
	console.log("Loop is set to " + video.loop);

});

document.querySelector("#play").addEventListener("click", function() {
	
	console.log("Play Video");
	video.play();

	document.querySelector("#volume").textContent = video.volume * 100 + "%";

});


document.querySelector("#pause").addEventListener("click", function() {
	
	console.log("Pause Video");
	video.pause();

});

document.querySelector("#slower").addEventListener("click", function() {
	
	console.log("Slows down video");
	video.playbackRate = video.playbackRate * 0.9;
	console.log("Speed is " + video.playbackRate);
	
});

document.querySelector("#faster").addEventListener("click", function() {
	
	console.log("Speeds up video");
	video.playbackRate = video.playbackRate / 0.9;
	console.log("Speed is " + video.playbackRate);
	
});

document.querySelector("#skip").addEventListener("click", function() {
	console.log("Skip ahead");
	
	if (video.currentTime + 10 > video.duration) {
		video.currentTime = 0;
	} else {
		video.currentTime = video.currentTime + 10;
	}

	console.log("Video current time is " + video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
	if (video.muted) {
		video.muted = false;
		this.innerText = "Mute";
		console.log("Video unmuted");
	} else {
		video.muted = true;
		this.innerText = "Unmute";
		console.log("Video muted");
	}
});

document.querySelector("#slider").addEventListener("input", function() {
	console.log("Current volume is " + video.volume);
	video.volume = this.value / 100;
	console.log("Current volume is " + video.volume);

	document.querySelector("#volume").innerText = this.value + "%";
	console.log(document.querySelector("#volume"));
});

document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});

