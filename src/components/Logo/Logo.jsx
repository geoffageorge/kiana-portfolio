import { assetUrl } from '../../lib/urls.js';
import './Logo.css';

export default function Logo({ className = '' }) {
  return (
    <img className={`brand-logo ${className}`} src={assetUrl('obayashi-v13-figma/imgLogo2.svg')} width="40" height="27" alt="" aria-hidden="true" data-figma-node="1005:8" />
  );
}
