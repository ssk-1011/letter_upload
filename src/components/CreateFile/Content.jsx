import React from 'react';

export default function Content({ letterText, faithfulText, hrText, refNo }) {
  const now = new Date();
  const date = now.toLocaleDateString();
  // const time = now.toLocaleTimeString();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <main className="h-[85%] p-8 bg-[#ffffff] text-black flex flex-col justify-between">
      {/* Ref No and Date/Time */}
      <div className="flex justify-between mb-4 text-black">
        <p className="text-left font-semibold">{refNo ? `Ref: ${refNo}` : ''}</p>
        <div className="text-right">
          <p>{date} {time}</p>
          
        </div>
      </div>

      {/* Letter Text */}
      <div className="flex-1 whitespace-pre-wrap text-justify text-black">
        {letterText || 'Type your letter content here…'}
      </div>

      {/* Bottom Left: Faithfully and HR */}
      <div className="mt-6 ml-10 pb-12 text-left  text-left space-y-1 text-black">
        {faithfulText && <p>{faithfulText}</p>}
        {hrText && <p>{hrText}</p>}
      </div>
    </main>
  );
}


//mt-6 ml-16 pb-16 text-left  text-left space-y-1 text-black