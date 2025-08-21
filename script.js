import data from "./data.json" with {type: "json"}

const word = document.getElementById(`word`);

const def = document.createElement(`div`);
document.body.appendChild(def);

const btn = document.getElementById(`btn`);

async function getDef(){
    def.style.color = `black`;
    const wordVal = String(word.value).trim();
    def.innerText = 
    `Finding Definition of ${wordVal}...`;

    if(!wordVal.includes(` `)){
        const src = 
        data[`src`].replace(`[w]`, wordVal)
        .replace(`[lang]`, data[`lang`]);

        const res = await fetch(src);

        if(!res.ok){
            def.style.color = `red`;
            def.innerText = `${res.status} Error: Not Found`;
            return;
        }

        const Data = await res.json();

        let example = ``;

        try{
            example = 
            String(JSON.stringify(Data[0][`meanings`][1][`definitions`][0][`example`]))
            .replace(`undefined`, `No example`);
        }
        catch{
            example = `No example`;
        }

        def.innerText = 
        `${Data[0][`meanings`][0][`partOfSpeech`]}
        ${Data[0][`meanings`][0][`definitions`][0][`definition`]}
        
        Example:
        ${example}
        `

    } else{
        def.style.color = `red`;
        def.innerText = `Only one Word`;
    }
}

btn.onclick = getDef;