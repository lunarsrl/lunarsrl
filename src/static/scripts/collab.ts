let particles: DustParticle[] = [];

interface DustParticle {
    x: number,
    y: number
}


let selectedTrack = -1;
const list = document.getElementsByTagName("li");
const header = document.getElementById("header")
const credits = document.getElementById("credit")
const musicbox = document.getElementById("MusicBox")
const canvas = document.getElementById("canvas");
const body = document.body;

const waitingAudio = new Audio("static/audio/collab/Waiting.ogg");
// const buttonAudio = new Audio("static/audio/collab/Brr.oggc")


if (list != null ) {
    for (let i = 0; i < list.length; i += 1) {
        let item = list.item(i);
        if (item != null && musicbox != null) {
            item.addEventListener("click", (event) => {
                musicbox.style.filter = "none";
                waitingAudio.pause();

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


        if (cv != null && musicbox != null) {
            body.addEventListener("click", function(event) {
                particles.push(
                    {
                    x: event.x,
                    y: event.y
                    }
                )

            });

            canvas.width = body.scrollWidth;
            canvas.height = body.scrollHeight;


            switch (selectedTrack) {
                default:
                    musicbox.style.filter = "grayscale(100)"
                    waitingAudio.play();
                    requestAnimationFrame(noSelection)
                    break;
                //-----------
                case 1:

                    break;
            }

        } else {
            console.log("prob body")
        }
    } else {
        console.log("Is body null?")
    }



function noSelection() {
    console.log("ANIMATION REQUESTED")
    if (canvas instanceof HTMLCanvasElement) {
        let cv = canvas.getContext("2d");
        if (cv!=null) {
            cv.globalCompositeOperation = "destination-over";
            cv.translate(0,0)
            cv.clearRect(0, 0, canvas.width, canvas.height); // clear canvas

            cv.save()
            // cv.fillRect(0,0,canvas.width,canvas.height);



            particles.forEach((item, index) => {
                console.log("INDEX:" + index)

                let num = Math.floor(Math.random() * 11);
                cv.fillStyle = "white"
                cv.beginPath()
                cv.ellipse(item.x, item.y, 2,2,0,0,360,false);
                cv.fill()



                if (num % 2) {
                    item.x+=2;
                } else {
                    item.x-=2;
                }
                item.y +=2;

                if (item.y > canvas.height) {
                    particles.splice(index, 1);
                }

            })

            cv.restore()
        }
    }

    window.requestAnimationFrame(noSelection);
}

function santaClausIsCominToTown() {

}

