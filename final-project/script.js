const journeyStops = document.querySelectorAll(".journey-stop");

function updateActiveState() {
    let activeStop = null;
    let closestPosition = -Infinity;

    journeyStops.forEach(function (stop) {
        const section = document.querySelector(stop.getAttribute("href"));
        const position = section.getBoundingClientRect().top;

        if (position <= 150 && position > closestPosition) {
            closestPosition = position;
            activeStop = stop;
        }
    });

    journeyStops.forEach(function (stop) {
        stop.classList.remove("active");
    });

    if (activeStop) {
        activeStop.classList.add("active");
    }
}

window.addEventListener("scroll", updateActiveState);
updateActiveState();