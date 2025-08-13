document.body.style.display = "flex";
document.body.style.justifyContent = "center";
document.body.style.alignItems = "center";
document.body.style.height = "100vh";
document.body.style.background = "linear-gradient(135deg, #0f2027, #203a43, #2c5364)";
document.body.style.fontFamily = "'Orbitron', sans-serif";
document.body.style.boxSizing="border-box";
let main = document.createElement("div");
document.body.appendChild(main);

let race = document.createElement("div");
race.id = "main-container";
race.style.border = "2px solid black";
race.style.padding = "15px";
race.style.color = "pink";
race.style.width = "100%";
race.style.maxWidth = "320px";
race.style.height = "auto";
race.style.display = "flex";
race.style.boxSizing = "border-box";
race.style.flexDirection = "column";
race.style.background = "rgba(20, 20, 20, 0.9)";
race.style.borderRadius = "15px";
race.style.boxShadow = "0 0 30px rgba(0, 255, 255, 0.5), 0 0 60px rgba(0, 255, 255, 0.2)";
race.style.border = "2px solid rgba(0,255,255,0.3)";
race.style.backdropFilter = "blur(8px)";
main.appendChild(race);

let cotton = document.createElement("div");
cotton.id = "topper";
cotton.style.width = "100%";
cotton.style.height = "60px";
cotton.style.border = "2px solid rgba(255, 165, 0, 0.8)";
cotton.style.display = "flex";
cotton.style.justifyContent = "center";
cotton.style.alignItems = "center";
cotton.style.backgroundColor = "orange";
cotton.style.padding = "5px";
cotton.style.borderRadius = "12px";
cotton.style.marginBottom = "10px";
cotton.style.boxSizing = "border-box";
cotton.style.boxShadow = "inset 0 0 10px rgba(0,255,255,0.5)";
race.appendChild(cotton);

let money = document.createElement("input");
money.type = "text";
money.placeholder = "0";
money.id = "calculate";
money.style.width = "100%";
money.style.fontSize = "22px";
money.style.boxSizing = "border-box";
money.style.margin = "0";
money.style.borderRadius = "8px";
money.style.textAlign = "right";
money.style.padding = "12px";
money.style.background = "black";
money.style.color = "#0ff";
money.style.border = "none";
money.style.outline = "none";
money.style.fontFamily = "'Orbitron', sans-serif";
money.style.boxShadow = "inset 0 0 10px rgba(0,255,255,0.5)";
cotton.appendChild(money);

let grapes = document.createElement("div");
grapes.style.border = "4px solid grey";
grapes.style.padding = "10px";
grapes.style.display = "grid";
grapes.style.width = "100%";
grapes.style.boxSizing = "border-box";
grapes.style.padding = "8px";
grapes.style.gridTemplateColumns = "repeat(4, 1fr)";
grapes.style.gap = "6px";
race.appendChild(grapes);

let swan = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","%","+",
    "✖","Past","(",")",
    "=","C","x²","√"
];

function getHistory() {
    return JSON.parse(localStorage.getItem("calcHistory")) || [];
}
function saveHistory(history) {
    localStorage.setItem("calcHistory", JSON.stringify(history));
}
function addToHistory(expression, result) {
    let history = getHistory();
    history.push(`${expression} = ${result}`);
    saveHistory(history);
}
function updateHistory() {
    let history = getHistory();
    historyContent.innerHTML = "";
    if (history.length === 0) {
        historyContent.innerHTML = "<p style='text-align:center; color:gray;'>No history</p>";
        return;
    }
    history.forEach(item => {
        let p = document.createElement("p");
        p.textContent = item;
        p.style.margin = "3px 0";
        historyContent.appendChild(p);
    });
}
function showHistory() {
    updateHistory();
    historyPopup.style.display = "block";
}

let historyPopup = document.createElement("div");
historyPopup.style.position = "absolute";
historyPopup.style.top = "50%";
historyPopup.style.left = "50%";
historyPopup.style.transform = "translate(-50%, -50%)";
historyPopup.style.width = "250px";
historyPopup.style.background = "rgba(0,0,0,0.95)";
historyPopup.style.border = "2px solid cyan";
historyPopup.style.borderRadius = "10px";
historyPopup.style.padding = "15px";
historyPopup.style.color = "white";
historyPopup.style.fontFamily = "'Orbitron', sans-serif";
historyPopup.style.boxShadow = "0 0 20px cyan";
historyPopup.style.display = "none";
historyPopup.style.zIndex = "1000";

let historyTitle = document.createElement("h3");
historyTitle.textContent = "Calculation History";
historyTitle.style.textAlign = "center";
historyTitle.style.marginBottom = "10px";
historyPopup.appendChild(historyTitle);

let historyContent = document.createElement("div");
historyContent.style.maxHeight = "150px";
historyContent.style.overflowY = "auto";
historyContent.style.fontSize = "14px";
historyContent.style.padding = "5px";
historyContent.style.border = "1px solid rgba(0,255,255,0.4)";
historyContent.style.marginBottom = "10px";
historyPopup.appendChild(historyContent);

let clearBtn = document.createElement("button");
clearBtn.textContent = "Clear History";
clearBtn.style.width = "100%";
clearBtn.style.padding = "8px";
clearBtn.style.background = "linear-gradient(145deg, #f00, #a00)";
clearBtn.style.color = "white";
clearBtn.style.border = "none";
clearBtn.style.borderRadius = "6px";
clearBtn.style.cursor = "pointer";
clearBtn.addEventListener("click", () => {
    localStorage.removeItem("calcHistory");
    updateHistory();
});
historyPopup.appendChild(clearBtn);

let closeBtn = document.createElement("button");
closeBtn.textContent = "Close";
closeBtn.style.width = "100%";
closeBtn.style.padding = "8px";
closeBtn.style.marginTop = "5px";
closeBtn.style.background = "linear-gradient(145deg, #0ff, #08f)";
closeBtn.style.color = "black";
closeBtn.style.border = "none";
closeBtn.style.borderRadius = "6px";
closeBtn.style.cursor = "pointer";
closeBtn.addEventListener("click", () => {
    historyPopup.style.display = "none";
});
historyPopup.appendChild(closeBtn);

document.body.appendChild(historyPopup);

swan.forEach(text => {
    let peacock = document.createElement("button");
    peacock.textContent = text;
    peacock.style.padding = "15px";
    peacock.style.background = "linear-gradient(145deg, #0ff, #08f)";
    peacock.style.color = "black";
    peacock.style.fontWeight = "bold";
    peacock.style.fontSize = "18px";
    peacock.style.border = "none";
    peacock.style.borderRadius = "8px";
    peacock.style.cursor = "pointer";
    peacock.style.fontFamily = "'Orbitron', sans-serif";
    peacock.style.transition = "all 0.2s ease";
    peacock.style.boxShadow = "0 4px 10px rgba(0,255,255,0.6), inset 0 -3px 6px rgba(0,0,0,0.4)";

    peacock.addEventListener("mouseover", () => {
        peacock.style.transform = "scale(1.1)";
        peacock.style.boxShadow = "0 0 20px #0ff, 0 0 40px #0ff";
        peacock.style.background = "linear-gradient(145deg, #08f, #0ff)";
    });
    peacock.addEventListener("mouseout", () => {
        peacock.style.transform = "scale(1)";
        peacock.style.background = "linear-gradient(145deg, #0ff, #08f)";
        peacock.style.boxShadow = "0 4px 10px rgba(0,255,255,0.6), inset 0 -3px 6px rgba(0,0,0,0.4)";
    });
    peacock.addEventListener("mousedown", () => {
        peacock.style.transform = "scale(0.9)";
    });
    peacock.addEventListener("mouseup", () => {
        peacock.style.transform = "scale(1)";
    });

    peacock.addEventListener("click", () => {
        if (text === "=") {
            try {
                let expression = money.value;
                let result = eval(expression);
                if (expression.trim() !== "") {
                    addToHistory(expression, result);
                }
                money.value = result;
                updateHistory();
            } catch {
                money.value = "Error";
            }
        } else if (text === "✖") {
            money.value = money.value.slice(0, -1);
        } else if (text === "Past") {
            showHistory();
        } else if (text==="C") {
           money.value = '';
        } else if (text === "x²") {
            let value = parseFloat(money.value);
            if (!isNaN(value)) {
              money.value = value ** 2;
            }
        } else if (text === "√") {
            let value = parseFloat(money.value);
            if (!isNaN(value) && value >= 0) {
               money.value = Math.sqrt(value);
            } else {
            money.value = "Error";
            }
        } else if (text==="."){
             if (money.value === "" || isNaN(money.value.slice(-1))) {
                money.value += "0.";
            } else {
                money.value += ".";
            }
        }
        else {
            money.value += text;
        }
    });

    grapes.appendChild(peacock);
});

function clearDisplay() {
    display.value = '';
}