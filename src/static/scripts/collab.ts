enum PlayerStates {
    Paused,
    Playing
}

let selectedTrack = -1;
const list = document.getElementsByTagName("li");
const header = document.getElementById("header")
const credits = document.getElementById("credit")
const musicbox = document.getElementById("MusicBox")
const canvas = document.getElementById("canvas");

if (list != null ) {


    for (let i = 0; i < list.length; i += 1) {

        let item = list.item(i);
        if (item != null) {
            item.addEventListener("click", (event) => {
                let itemElement = item as HTMLElement;

                if (selectedTrack != -1) {
                    let lastElement = list.item(selectedTrack) as HTMLElement
                    lastElement.style.background = "none";
                    lastElement.style.color = "black"
                    itemElement.style.background = "red";
                    itemElement.style.color = "white"
                } else {
                    itemElement.style.background = "red";
                    itemElement.style.color = "white"
                }

                selectedTrack = i;

                if (header != null && musicbox != null && credits != null )  {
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
            })

            item.addEventListener("mouseover", (event) => {
                let itemElement = item as HTMLElement;

                if (i != selectedTrack) {
                    itemElement.style.background = "black";
                    itemElement.style.color = "#ffc93f"
                }
            })

            item.addEventListener("mouseleave", (event) => {
                let itemElement = item as HTMLElement;
                if (i != selectedTrack) {
                    itemElement.style.background = "none";
                    itemElement.style.color = "black"
                }


            })
        }
    }
} else {
    console.log("List does not exist for some reason")
}



    if (canvas instanceof HTMLCanvasElement) {
        let cv = canvas.getContext("2d");
        if (cv != null) {

            switch (selectedTrack) {
                default:
                    requestAnimationFrame(noSelection)
                    break;
                //-----------
                case 1:
                    requestAnimationFrame(santaClausIsCominToTown)
                    break;
            }

        }
    }



function noSelection() {

}

function santaClausIsCominToTown() {

}

