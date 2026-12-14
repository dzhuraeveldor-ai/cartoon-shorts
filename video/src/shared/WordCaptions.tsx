import React from ‘react’;
import {useCurrentFrame} from ‘remotion’;

export type CaptionWord = {
text: string;
start: number;
end: number;
};

type WordCaptionsProps = {
captions: CaptionWord[];
};

export const WordCaptions: React.FC = ({
captions,
}) => {
const frame = useCurrentFrame();

const activeCaption = captions.find(
(caption) => frame >= caption.start && frame < caption.end
);

if (!activeCaption) {
return null;
}

return (
<div
style={{
position: ‘absolute’,
top: ‘70%’,
left: ‘50%’,
transform: ‘translate(-50%, -50%)’,
width: ‘90%’,
textAlign: ‘center’,
color: ‘#ffffff’,
fontFamily: ‘Arial, “Noto Sans”, sans-serif’,
fontSize: 66,
fontWeight: 900,
lineHeight: 1.15,
WebkitTextStroke: ‘1.5px black’,
paintOrder: ‘stroke fill’,
textShadow: ‘2px 3px 2px rgba(0,0,0,0.8)’,
pointerEvents: ‘none’,
}}
>
{activeCaption.text}
);
};
