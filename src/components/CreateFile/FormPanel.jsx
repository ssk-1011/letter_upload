import React, { useState } from 'react';

export default function FormPanel({ data, setData, onDownload }) {
  const [errors, setErrors] = useState({});

  const handleChange = e => {
    const { name, value, files } = e.target;
    if (name === 'logo' && files[0]) {
      const reader = new FileReader();
      reader.onload = e2 => setData({ ...data, logo: e2.target.result });
      reader.readAsDataURL(files[0]);
      setErrors(prev => ({ ...prev, logo: '' }));
    } else {
      setData({ ...data, [name]: value });
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleDownloadClick = () => {
    const newErrors = {};
    if (!data.logo) newErrors.logo = 'Please upload a logo';
    if (!data.title.trim()) newErrors.title = 'Please enter title';
    if (!data.description.trim()) newErrors.description = 'Please enter description';
    if (!data.email.trim()) newErrors.email = 'Please enter email';
    if (!data.phone.trim()) newErrors.phone = 'Please enter phone number';
    if (!data.letterText.trim()) newErrors.letterText = 'Please enter letter content';
    if (!data.footerText.trim()) newErrors.footerText = 'Please enter footer text';
    if (!data.layout) newErrors.layout = 'Please select header layout';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onDownload();
  };

  const inputClass = field =>
    `w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-red-500 focus:border-red-200 focus:ring-red-200'
        : 'border-gray-300 focus:border-blue-200 focus:ring-blue-200'
    }`;

  return (
    <form className="grid grid-cols-1 gap-4 p-6 bg-white shadow-lg rounded-xl max-w-sm mx-auto text-black">
      {/* Logo Upload */}
      <div>
        <input
          type="file"
          name="logo"
          accept=".jpg,.jpeg,.png"
          onChange={handleChange}
          className={inputClass('logo')}
        />
        {errors.logo && <p className="text-red-500 text-sm mt-1">{errors.logo}</p>}
      </div>

      {/* Title */}
      <div>
        <input
          type="text"
          name="title"
          placeholder="Letter Title"
          value={data.title}
          onChange={handleChange}
          className={inputClass('title')}
        />
        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
      </div>

      {/* Description */}
      <div>
        <input
          type="text"
          name="description"
          placeholder="Short description"
          value={data.description}
          onChange={handleChange}
          className={inputClass('description')}
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
      </div>

      {/* Email */}
      <div>
        <input
          type="email"
          name="email"
          placeholder="email@example.com"
          value={data.email}
          onChange={handleChange}
          className={inputClass('email')}
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      {/* Phone */}
      <div>
        <input
          type="text"
          name="phone"
          placeholder="+91 00000 00000"
          value={data.phone}
          onChange={handleChange}
          className={inputClass('phone')}
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
      </div>

      {/* Letter Text */}
      <div>
        <textarea
          rows={4}
          name="letterText"
          placeholder="Write your letter here..."
          value={data.letterText}
          onChange={handleChange}
          className={inputClass('letterText')}
          wrap="hard"
        />
        {errors.letterText && <p className="text-red-500 text-sm mt-1">{errors.letterText}</p>}
      </div>

      {/* Faithfully Text */}
      <div>
        <input
          type="text"
          name="faithfulText"
          placeholder="Faithfully,"
          value={data.faithfulText}
          onChange={handleChange}
          className={inputClass('faithfulText')}
        />
      </div>

      {/* HR/Department Name */}
      <div>
        <input
          type="text"
          name="hrText"
          placeholder="HR / Department Name"
          value={data.hrText}
          onChange={handleChange}
          className={inputClass('hrText')}
        />
      </div>

      {/* Footer */}
      <div>
        <input
          type="text"
          name="footerText"
          placeholder="Footer details"
          value={data.footerText}
          onChange={handleChange}
          className={inputClass('footerText')}
        />
        {errors.footerText && <p className="text-red-500 text-sm mt-1">{errors.footerText}</p>}
      </div>

      {/* Layout Selection */}
     <div>
  <select
    name="layout"
    value={data.layout}
    onChange={handleChange}
    className={`w-full px-3 py-1.5 border rounded-lg focus:outline-none focus:ring-2 ${
      errors.layout
        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
        : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
    }`}
  >
    <option value="">--Select layout--</option>
    <option value="1">Logo | Title | Email</option>
    <option value="2">Title | Logo | Email</option>
    <option value="3">Title | Email | Logo</option>
  </select>
  {errors.layout && <p className="text-red-500 text-sm mt-1">{errors.layout}</p>}
</div>


      {/* Download Button */}
      <button
        type="button"
        onClick={handleDownloadClick}
        className="px-5 py-1.5 bg-[#525B88] w-48 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm"
      >
        Download PDF
      </button>
    </form>
  );
}
