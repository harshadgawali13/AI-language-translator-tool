const inputText = document.getElementById("inputText");

inputText.addEventListener("input", function(){

    document.getElementById("charCount").innerText =
    "Characters: " + this.value.length;

    if(this.value.length > 0){

        this.value =
        this.value.charAt(0).toUpperCase() +
        this.value.slice(1);

    }

});


async function translateText(){

    let text =
    document.getElementById("inputText").value.trim();

    if(!text){

        alert("Please enter text");
        return;

    }

    let source =
    document.getElementById("sourceLang").value;

    let target =
    document.getElementById("targetLang").value;

    const url =
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        document.getElementById("outputText").value =
        data.responseData.translatedText;

    }

    catch(error){

        alert("Translation failed!");
        console.log(error);

    }

}


function copyText(){

    let text =
    document.getElementById("outputText").value;

    navigator.clipboard.writeText(text);

    alert("Copied Successfully!");

}


function speakText(){

    let text =
    document.getElementById("outputText").value;

    let target =
    document.getElementById("targetLang").value;

    let speech =
    new SpeechSynthesisUtterance(text);

    if(target==="mr"){

        speech.lang="mr-IN";

    }

    else if(target==="hi"){

        speech.lang="hi-IN";

    }

    else{

        speech.lang="en-US";

    }

    window.speechSynthesis.speak(speech);

}


function swapLanguages(){

    let source =
    document.getElementById("sourceLang");

    let target =
    document.getElementById("targetLang");

    let temp = source.value;

    source.value = target.value;

    target.value = temp;

}


function toggleTheme(){

    document.body.classList.toggle("dark");

}