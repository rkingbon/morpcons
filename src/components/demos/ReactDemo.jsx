import { useState } from 'react';
import { MorpCon } from 'morpcons/react';
import 'morpcons/icons/copy';
import 'morpcons/icons/heart';

/** Live check: rendered by the morpcons/react wrapper (controlled state). */
export default function ReactDemo() {
  const [copied, setCopied] = useState(false);
  const [liked, setLiked] = useState(false);
  return (
    <div className="fw-demo">
      <button className="btn" type="button" aria-label={copied ? 'Copied' : 'Copy'} onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }}>
        <MorpCon name="copy" state={copied ? 'done' : 'idle'} size={20} /> {copied ? 'Copied' : 'Copy'}
      </button>
      <button className="btn" type="button" aria-pressed={liked} onClick={() => setLiked((v) => !v)}>
        <MorpCon name="heart" state={liked ? 'liked' : 'idle'} size={20} color={liked ? '#e0464c' : undefined} /> {liked ? 'Liked' : 'Like'}
      </button>
      <span className="badge">React wrapper</span>
    </div>
  );
}
