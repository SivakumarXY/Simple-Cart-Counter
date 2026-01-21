const getPlus = document.getElementById("getPlus");
const getMinus = document.getElementById("getMinus");
const getCount = document.getElementById("getCount");
const getReset = document.getElementById("getReset");


let count = 0;

getPlus.addEventListener("click", () => {
    count++;
    getCount.textContent = `Count: ${count}`;
    getCount.style.color = "black";
});

getMinus.addEventListener("click", () => {
    if (count > 0) {
        count--;
    }
    getCount.textContent = `Count: ${count}`;

    if (count === 0) {
        getCount.style.color = "red";
    }
});


getReset.addEventListener("click", () => {
    count = 0;
    getCount.textContent = "Count: 0";
    getCount.style.color = "black";
});

