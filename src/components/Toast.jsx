import { useEffect, useState } from 'react';
import { LuCheck, LuX, LuInfo } from 'react-icons/lu';

const icons = {
  success: LuCheck,
  error: LuX,
  info: LuInfo,
};

const Toast = ({ message, type = 'success', onClose }) => {
  const [exiting, setExiting] = useState(false);
  const Icon = icons[type] || LuInfo;

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 2600);
    const closeTimer = setTimeout(onClose, 3000);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(closeTimer);
    };
  }, [onClose]);

  return (
    <div className={`toast toast-${type} ${exiting ? 'toast-exit' : ''}`}>
      <Icon />
      <span>{message}</span>
      <button className="toast-close" onClick={onClose}>
        <LuX />
      </button>
    </div>
  );
};

export default Toast;
