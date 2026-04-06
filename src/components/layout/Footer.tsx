import { Github, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer" id="main-footer">
      <div className="footer-links">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">
          <Github size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
          GitHub
        </a>
        <a href="#">数据纠错</a>
        <a href="#">API</a>
      </div>
      <p>
        Made with <Heart size={12} style={{ verticalAlign: 'middle', color: '#ef4444' }} /> •
        数据仅供参考，请以厂商官网为准 •
        最近更新: 2025-03
      </p>
    </footer>
  );
}
