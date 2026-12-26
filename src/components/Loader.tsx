import { useEffect, useState } from 'react';
export default function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const timer = window.setTimeout(() => setVisible(false), 420); return () => window.clearTimeout(timer); }, []);
  return <div className={`loader ${visible ? '' : 'loader--hidden'}`} aria-hidden="true"><div className="loader__mark">B<span>.</span></div><div className="loader__track"><i /></div></div>;
}
