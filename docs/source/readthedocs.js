// Trigger the Read the Docs Addons Search modal when clicking on "Search docs"
// input from the topnav.
// NOTE: The selector of the search input may need to be adjusted based on the
// theme.
document.querySelector("[role='search'] input").addEventListener("focusin", () => {
	const event = new CustomEvent("readthedocs-serach-show");
	document.dispatchEvent(event);
});
