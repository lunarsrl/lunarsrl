var PlayerStates;
(function (PlayerStates) {
    PlayerStates[PlayerStates["Paused"] = 0] = "Paused";
    PlayerStates[PlayerStates["Playing"] = 1] = "Playing";
})(PlayerStates || (PlayerStates = {}));
var list = document.getElementById("SongList");
if (typeof list == typeof HTMLOListElement) {
    alert("HEY!");
}
