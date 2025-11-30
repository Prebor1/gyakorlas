const tablazattomb = [
    {
        varos: "Athen",
        agazat1: "politika",
        agazat2: "tudomany",
        pelda1: "demokracia",
        pelda2: "filozofia"
    },
    {
        varos: "Egyiptom",
        agazat1: "mezogazdasag",
        pelda1: "csatornak",
    },
    {
        varos: "Sparta",
        agazat1: "nevelestudomany",
        agazat2: "harcaszat",
        pelda1: "agoge",
        pelda2: "hoplita",

    },
]

const table = document.createElement("table");
document.body.appendChild(table);

const thead = document.createElement("thead");
table.appendChild(thead);

const tr = document.createElement("tr");
thead.appendChild(tr);

const header = ["Okori telepules", "Agazat", "Pelda"]

for (const elem of header){
    const th = document.createElement("th");
    th.innerText = elem;
    tr.appendChild(th);

}

const tbody = document.createElement("tbody")
table.appendChild(tbody)

for (const a of tablazattomb){

    const tr1 = document.createElement("tr")
    tbody.appendChild(tr1)

    const td1 = document.createElement("td")
    td1.innerText = a.varos
    tr1.appendChild(td1)
    
    const td2 = document.createElement("td")
    td2.innerText = a.agazat1
    tr1.appendChild(td2)
   
    const td3 = document.createElement("td")
    td3.innerText = a.pelda1
    tr1.appendChild(td3)

    if (a.agazat2 != undefined && a.pelda2 != undefined){

        const tr2 = document.createElement("tr")
        tbody.appendChild(tr2)

        const td4 = document.createElement("td")
        td4.innerText = a.agazat2
        tr2.appendChild(td4)

        const td5 = document.createElement("td")
        td5.innerText = a.pelda2
        tr2.appendChild(td5)

        td1.rowSpan = 2
    }
}

function changeTable(e){
    const checkbox = e.target;

    if (checkbox.checked) {
        htmlDiv.classList.add('hide');
        jsDiv.classList.remove('hide');
    } 
    if (!checkbox.checked){
        jsDiv.classList.add('hide');
        htmlDiv.classList.remove('hide');
    }
}

const jsDiv = document.createElement('div');
document.body.appendChild(jsDiv);
jsDiv.id = "jssection";
jsDiv.classList.add('hide');
jsDiv.appendChild(table);

const checkbox = document.getElementById('tableselector');
const htmlDiv = document.getElementById('htmlsection');

checkbox.addEventListener('change', changeTable);
