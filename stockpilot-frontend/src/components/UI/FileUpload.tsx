import React, { useId, useState } from 'react';
import { Upload, X } from 'lucide-react';

export interface FileUploadProps {
  label?: string;
  accept?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  onChange: (file: File | null) => void;
  className?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  label,
  accept,
  error,
  hint,
  required,
  onChange,
  className = '',
}) => {
  const id = useId();
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFile = (file: File | null) => {
    setFileName(file ? file.name : null);
    onChange(file);
  };

  return (
    <div className={`sp-field sp-field--full ${className}`}>
      {label && (
        <label htmlFor={id} className="sp-field__label">
          {label}
          {required && <span className="sp-field__required" aria-hidden="true"> *</span>}
        </label>
      )}
      <label
        htmlFor={id}
        className={`sp-upload ${error ? 'sp-upload--error' : ''}`}
      >
        <Upload size={20} className="text-(--color-primary)" aria-hidden="true" />
        <span className="text-sm font-medium">
          {fileName ? fileName : 'Click to choose a file'}
        </span>
        {accept && !fileName && (
          <span className="text-xs text-(--color-text-muted)">
            Accepted: {accept}
          </span>
        )}
        <input
          id={id}
          type="file"
          accept={accept}
          required={required}
          className="sr-only"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        />
      </label>
      {fileName && (
        <button
          type="button"
          onClick={() => handleFile(null)}
          className="inline-flex items-center gap-1 text-xs text-(--color-text-muted) hover:text-(--color-text) self-start mt-1 cursor-pointer"
        >
          <X size={12} />
          Clear file
        </button>
      )}
      {error && <p className="sp-field__error" role="alert">{error}</p>}
      {!error && hint && <p className="sp-field__hint">{hint}</p>}
    </div>
  );
};

export default FileUpload;

