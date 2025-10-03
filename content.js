if (window.location.hostname === "www.youtube.com") {
	// 移除按鈕的函數
	function removeRemoteButton() {
		// 查找並移除 YouTube 電視播放按鈕
		const buttonToRemove = document.querySelector(".ytp-remote-button");
		if (buttonToRemove) {
			buttonToRemove.remove();
			console.log("YouTube 電視播放按鈕已移除");
		}
	}

	// 立即嘗試移除
	removeRemoteButton();

	// 監控 DOM 變化
	const observer = new MutationObserver(function (mutations) {
		mutations.forEach(function (mutation) {
			if (mutation.type === "childList") {
				// 檢查是否有新增的節點包含遙控按鈕
				mutation.addedNodes.forEach(function (node) {
					if (node.nodeType === Node.ELEMENT_NODE) {
						// 檢查新增的節點本身或其子節點
						if (node.matches && node.matches(".ytp-remote-button")) {
							node.remove();
						} else if (node.querySelector) {
							const remoteButton =
								node.querySelector(".ytp-remote-button");
							if (remoteButton) {
								remoteButton.remove();
								console.log("動態載入的 YouTube 電視播放按鈕已移除");
							}
						}
					}
				});
			}
		});
	});

	// 開始觀察整個文檔的變化
	observer.observe(document.body, {
		childList: true,
		subtree: true,
	});

	// 定期檢查（作為備用方案）
	setInterval(removeRemoteButton, 2000);
}
