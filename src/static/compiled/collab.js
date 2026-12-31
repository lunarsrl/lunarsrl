var particles = [];
var selectedTrack = -1;
var list = document.getElementsByTagName("li");
var header = document.getElementById("header");
var credits = document.getElementById("credit");
var musicbox = document.getElementById("MusicBox");
var canvas = document.getElementById("canvas");
var body = document.body;
var waitingAudio = new Audio("static/audio/collab/Waiting.ogg");
// const buttonAudio = new Audio("static/audio/collab/Brr.oggc")
if (list != null) {
    var _loop_1 = function (i) {
        var item = list.item(i);
        if (item != null && musicbox != null) {
            item.addEventListener("click", function (event) {
                musicbox.style.filter = "none";
                waitingAudio.pause();
                var itemElement = item;
                if (selectedTrack != -1) {
                    var lastElement = list.item(selectedTrack);
                    lastElement.style.background = "none";
                    lastElement.style.color = "black";
                    itemElement.style.background = "red";
                    itemElement.style.color = "white";
                }
                else {
                    itemElement.style.background = "red";
                    itemElement.style.color = "white";
                }
                selectedTrack = i;
                if (header != null && musicbox != null && credits != null) {
                    header.textContent = itemElement.textContent.substring(2, itemElement.textContent.length).trim();
                    switch (selectedTrack) {
                        default:
                            break;
                        case 0:
                            credits.textContent = "Abhishek, Sriram".toUpperCase();
                            break;
                        case 1:
                            credits.textContent = "Ayan, SRIRAM".toUpperCase();
                            break;
                        case 2:
                            credits.textContent = "Pranjal".toUpperCase();
                            break;
                        case 3:
                            credits.textContent = "Abhishek, Akilan, Sam".toUpperCase();
                            break;
                    }
                }
            });
            item.addEventListener("mouseover", function (event) {
                var itemElement = item;
                if (i != selectedTrack) {
                    itemElement.style.background = "black";
                    itemElement.style.color = "#ffc93f";
                }
            });
            item.addEventListener("mouseleave", function (event) {
                var itemElement = item;
                if (i != selectedTrack) {
                    itemElement.style.background = "none";
                    itemElement.style.color = "black";
                }
            });
        }
    };
    for (var i = 0; i < list.length; i += 1) {
        _loop_1(i);
    }
}
else {
    console.log("List does not exist for some reason");
}
if (canvas instanceof HTMLCanvasElement) {
    var cv = canvas.getContext("2d");
    if (cv != null && musicbox != null) {
        body.addEventListener("click", function (event) {
            particles.push({
                x: event.x,
                y: event.y
            });
        });
        canvas.width = body.scrollWidth;
        canvas.height = body.scrollHeight;
        switch (selectedTrack) {
            default:
                musicbox.style.filter = "grayscale(100)";
                waitingAudio.play();
                requestAnimationFrame(noSelection);
                break;
            //-----------
            case 1:
                break;
        }
    }
    else {
        console.log("prob body");
    }
}
else {
    console.log("Is body null?");
}
function noSelection() {
    console.log("ANIMATION REQUESTED");
    if (canvas instanceof HTMLCanvasElement) {
        var cv_1 = canvas.getContext("2d");
        if (cv_1 != null) {
            cv_1.globalCompositeOperation = "destination-over";
            cv_1.translate(0, 0);
            cv_1.clearRect(0, 0, canvas.width, canvas.height); // clear canvas
            cv_1.save();
            // cv.fillRect(0,0,canvas.width,canvas.height);
            particles.forEach(function (item, index) {
                console.log("INDEX:" + index);
                var num = Math.floor(Math.random() * 11);
                cv_1.fillStyle = "white";
                cv_1.beginPath();
                cv_1.ellipse(item.x, item.y, 2, 2, 0, 0, 360, false);
                cv_1.fill();
                if (num % 2) {
                    item.x += 2;
                }
                else {
                    item.x -= 2;
                }
                item.y += 2;
                if (item.y > canvas.height) {
                    particles.splice(index, 1);
                }
            });
            cv_1.restore();
        }
    }
    window.requestAnimationFrame(noSelection);
}
function santaClausIsCominToTown() {
}
