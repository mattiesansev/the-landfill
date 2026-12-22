import { useState } from "react";

const ShareButton = () => {
  const [message, setMessage] = useState("");

  const handleShare = async () => {
    setMessage("");
    try {
      if (!navigator.clipboard?.writeText) {
        setMessage("Copying isn't available here. Copy the page address from your browser.");
        return;
      }

      await navigator.clipboard.writeText(window.location.href);
      setMessage("Link copied!");
    } catch {
      setMessage("Couldn't copy automatically. Copy the page address from your browser.");
    }
  };

  return (
    <div className="article-share">
      <button
        type="button"
        className="article-share-button"
        onClick={handleShare}
      >
        Share
      </button>
      <span className="article-share-status" role="status" aria-live="polite">
        {message}
      </span>
    </div>
  );
};

export default ShareButton;
