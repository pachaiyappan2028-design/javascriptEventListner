let contentDisplay = document.getElementById("contentDisplay");
window.addEventListener("scroll", () => {
	console.log(window.scrollY);
	if (window.scrollY > 450) {
		contentDisplay.classList.add("displayContent");
		contentDisplay.classList.remove("hiddenContent");
	} else {
		contentDisplay.classList.remove("displayContent");
		contentDisplay.classList.add("hiddenContent");
	}
});
