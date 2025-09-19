import React, { forwardRef } from 'react';
import Header from './Header';
import Content from './Content';
import Footer from './Footer';

const LetterPreview = forwardRef(({ data, isDownload = false }, ref) => {
  const previewStyle =
    ' shadow-md rounded-xl border border-gray-400 p-4 w-[90%] max-w-3xl mx-auto text-black';
  const downloadStyle =
    ' w-[210mm] h-[297mm] mx-auto flex flex-col text-black';

  return (
    <div ref={ref} className={isDownload ? downloadStyle : previewStyle}>
      <Header {...data} />
      <Content 
        letterText={data.letterText} 
        faithfulText={data.faithfulText} 
        hrText={data.hrText} 
        refNo={data.refNo} 
      />
      <Footer footerText={data.footerText} />
    </div>
  );
});

export default LetterPreview;
