const text = document.getElementById("text")
const speakBtn = document.getElementById("speak")
const stopBtn = document.getElementById("stop")

let voices = []

function loadVoices() {
    voices = speechSynthesis.getVoices()
}

speechSynthesis.onvoiceschanged = loadVoices

speakBtn.onclick = () => {

    const value = text.value
    if (value.trim() === "") return

    const speech = new SpeechSynthesisUtterance(value)

    speech.lang = "en-US"   // правильный язык

    // выбираем английский голос
    speech.voice = voices.find(v => v.lang === "en-US")

    speech.rate = 0.8
    speech.pitch = 1

    speechSynthesis.speak(speech)

}

stopBtn.onclick = () => {
    speechSynthesis.cancel()
}