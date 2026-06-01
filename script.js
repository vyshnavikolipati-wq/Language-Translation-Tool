async function translateText() {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (text.trim() === "") {
        alert("Please enter text.");
        return;
    }

    const url =
        "https://google-translate1.p.rapidapi.com/language/translate/v2";

    const options = {
        method: "POST",
        headers: {
            "content-type": "application/x-www-form-urlencoded",
            "Accept-Encoding": "application/gzip",
            "X-RapidAPI-Key": "YOUR_RAPIDAPI_KEY",
            "X-RapidAPI-Host": "google-translate1.p.rapidapi.com"
        },
        body: new URLSearchParams({
            q: text,
            source: source,
            target: target
        })
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();

        document.getElementById("outputText").value =
            result.data.translations[0].translatedText;

    } catch (error) {
        console.error(error);
        alert("Translation Failed!");
    }
}

function copyText() {
    const text = document.getElementById("outputText");

    text.select();
    navigator.clipboard.writeText(text.value);

    alert("Copied Successfully!");
}

function speakText() {
    const text = document.getElementById("outputText").value;

    const speech = new SpeechSynthesisUtterance(text);

    window.speechSynthesis.speak(speech);
}