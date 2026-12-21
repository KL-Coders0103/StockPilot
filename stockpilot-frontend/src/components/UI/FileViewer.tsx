import React from 'react';
import Modal from './Modal';
import Button from './Button';

export interface FileViewerProps {
  open: boolean;
  onClose: () => void;
  url: string | null;
  title?: string;
}

export const FileViewer: React.FC<FileViewerProps> = ({
  open,
  onClose,
  url,
  title = 'File Preview',
}) => {
  const isImage = url ? /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i.test(url) : false;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="xl"
      footer={
        <>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="sp-btn sp-btn--secondary sp-btn--md"
            >
              Open in New Tab
            </a>
          )}
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
        </>
      }
    >
      {!url ? (
        <p className="text-sm text-(--color-text-muted)">No file available to preview.</p>
      ) : isImage ? (
        <img
          src={url}
          alt={title}
          className="max-h-[70vh] mx-auto rounded-lg border border-(--color-border)"
        />
      ) : (
        <iframe
          src={url}
          title={title}
          className="w-full h-[70vh] rounded-lg border border-(--color-border) bg-(--color-surface)"
        />
      )}
    </Modal>
  );
};

export default FileViewer;

