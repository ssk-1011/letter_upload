import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import LetterPreview from './LetterPreview';
import FormPanel from './FormPanel';

export default function CreateFile() {
  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem('letterData');
    return savedData
      ? JSON.parse(savedData)
      : {
          logo: '',
          title: '',
          description: '',
          email: '',
          phone: '',
          letterText: '',
          faithfulText: '',
          hrText: '',
          footerText: '',
          layout: '1',
          refNo: ''
        };
  });

  const previewRef = useRef();
  const [isDownload, setIsDownload] = useState(false);

  useEffect(() => {
    localStorage.setItem('letterData', JSON.stringify(data));
  }, [data]);

  const handleDownload = async () => {
    // Generate refNo
    const now = new Date();
    const refNo = `REF-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}-${now.getHours()}${now.getMinutes()}${now.getSeconds()}`;

    setData(prev => ({ ...prev, refNo }));
    setIsDownload(true);

    setTimeout(async () => {
      if (!previewRef.current) return;

      const canvas = await html2canvas(previewRef.current, { scale: 2, backgroundColor: '#ffffff' });
      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`letter-${refNo}.pdf`);

      setIsDownload(false);
    }, 300);
  };

  return (
    <>
      <div className="flex flex-col md:flex-row w-full max-w-8xl  shadow-2xl rounded-2xl overflow-hidden">
        <div className="w-full md:w-1/3 p-6 ">
          <FormPanel data={data} setData={setData} onDownload={handleDownload} />
        </div>

        <div className="w-full md:w-2/3 p-6 ">
          <LetterPreview data={data} ref={previewRef} isDownload={isDownload} />
        </div>
      </div>
    </>
  );
}
