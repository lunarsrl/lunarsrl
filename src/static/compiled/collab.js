var PlayerStates;
(function (PlayerStates) {
    PlayerStates[PlayerStates["Paused"] = 0] = "Paused";
    PlayerStates[PlayerStates["Playing"] = 1] = "Playing";
})(PlayerStates || (PlayerStates = {}));
var selectedTrack = -1;
var list = document.getElementsByTagName("li");
var header = document.getElementById("header");
var credits = document.getElementById("credit");
var musicbox = document.getElementById("MusicBox");
var canvas = document.getElementById("canvas");
if (list != null) {
    var _loop_1 = function (i) {
        var item = list.item(i);
        if (item != null) {
            item.addEventListener("click", function (event) {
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
    if (cv != null) {
        switch (selectedTrack) {
            default:
                requestAnimationFrame(noSelection);
                break;
            //-----------
            case 1:
                requestAnimationFrame(santaClausIsCominToTown);
                break;
        }
    }
}
function noSelection() {
}
function santaClausIsCominToTown() {
}
