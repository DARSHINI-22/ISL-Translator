let recognition;

function startListening() {
  document.getElementById("status").innerText = "🎙️ Listening...";
  document.getElementById("outputText").innerText = "";

  recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  const selectedLang = document.getElementById("languageSelect").value;
recognition.lang = selectedLang;
  recognition.interimResults = false;

  recognition.onresult = function (event) {
    const spokenText = event.results[0][0].transcript.toLowerCase().trim();
    document.getElementById("status").innerText = "✅ Transcription Complete";
    document.getElementById("outputText").innerText = "You said: " + spokenText;

    const videoPath = islMapping[spokenText];
    const videoElement = document.getElementById("videoPlayer");

    if (videoPath) {
      videoElement.src = videoPath;
      videoElement.style.display = "block";
    } else {
      videoElement.src = "assets/FlattenedVideos/fallback.mp4"; // fallback
      videoElement.style.display = "block";
    }

    videoElement.load();
    videoElement.play();
  };

  recognition.onerror = function (event) {
    document.getElementById("status").innerText = "⚠️ Error: " + event.error;
    alert("Speech Recognition Error: " + event.error);
  };

  recognition.start();
}

function stopListening() {
  if (recognition) {
    recognition.stop();
    document.getElementById("status").innerText = "⏹️ Listening Stopped";
  }
}
function handleManualInput() {
  const typedText = document.getElementById("manualInput").value.toLowerCase().trim();
  const videoPath = islMapping[typedText];
  const videoElement = document.getElementById("videoPlayer");

  if (videoPath) {
    videoElement.src = videoPath;
    videoElement.style.display = "block";
  } else {
    videoElement.src = "assets/FlattenedVideos/fallback.mp4";
    videoElement.style.display = "block";
  }

  videoElement.load();
  videoElement.play();
}


const input = document.getElementById("manualInput");
const suggestions = document.getElementById("suggestions");

input.addEventListener("input", () => {
  const query = input.value.toLowerCase().trim();
  suggestions.innerHTML = "";

  if (query.length === 0) return;

  const matches = Object.keys(islMapping).filter(phrase => phrase.startsWith(query));

  matches.slice(0, 5).forEach(match => {
    const li = document.createElement("li");
    li.textContent = match;
    li.onclick = () => {
      input.value = match;
      suggestions.innerHTML = "";
    };
    suggestions.appendChild(li);
  });
});