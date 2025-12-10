async function convert() {
    let text = document.getElementById("textInput").value;
    let voice = document.getElementById("voiceSelect").value;

    document.getElementById("result").innerHTML = "Processing...";

    let res = await fetch("/audio", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: `inputData=${encodeURIComponent(text)}&voice=${voice}`
    });

    let data = await res.json();

    if (data.success) {
        document.getElementById("result").innerHTML = `
            <audio controls src="${data.file}"></audio>
            <br><a href="${data.file}" download>Download Audio</a>
        `;
    }
}
