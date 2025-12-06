function makeTextBigger() {
	const textArea = document.getElementById("myTextArea");
	if (textArea) {
		textArea.style.fontSize = "24pt";
	}
}

function handleStyleChange() {
	alert("Radio button clicked!");

	const textArea = document.getElementById("myTextArea");
	const fancyRadio = document.getElementById("fancyRadio");
	if (!textArea || !fancyRadio) {
		return;
	}

	if (fancyRadio.checked) {
		textArea.style.fontWeight = "bold";
		textArea.style.color = "blue";
		textArea.style.textDecoration = "underline";
	} else {
		textArea.style.fontWeight = "normal";
		textArea.style.color = "black";
		textArea.style.textDecoration = "none";
	}
}

function mooText() {
	const textArea = document.getElementById("myTextArea");
	if (!textArea) {
		return;
	}

	const originalText = textArea.value;
	const upperText = originalText.toUpperCase();
	const sentences = upperText.split(".");

	const transformed = sentences.map((sentence) => {
		const trimmed = sentence.trim();
		if (trimmed.length === 0) {
			return "";
		}

		const words = trimmed.split(" ");
		const lastIndex = words.length - 1;
		if (lastIndex >= 0) {
			words[lastIndex] = `${words[lastIndex]}-MOO`;
		}
		return words.join(" ");
	});

	let result = transformed.join(". ");
	if (upperText.trim().endsWith(".")) {
		result = `${result}.`;
	}

	textArea.value = result;
}
