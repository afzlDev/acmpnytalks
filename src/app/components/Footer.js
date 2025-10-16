import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      {/* Language Links */}
      <div className="footer-languages">
        <span>Available in:</span>
        <ul>
          <li>
            <Link href="/malayalam" className="hover:text-white transition-colors">
              മലയാളം
            </Link>
          </li>
          <li>
            <Link href="/tamil" className="hover:text-white transition-colors">
              தமிழ்
            </Link>
          </li>
          <li>
            <Link href="/hindi" className="hover:text-white transition-colors">
              हिन्दी
            </Link>
          </li>
          <li>
            <Link href="/telugu" className="hover:text-white transition-colors">
              తెలుగు
            </Link>
          </li>
          <li>
            <Link href="/kannada" className="hover:text-white transition-colors">
              ಕನ್ನಡ
            </Link>
          </li>
          <li>
            <Link href="/bangla" className="hover:text-white transition-colors">
              বাংলা
            </Link>
          </li>
          <li>
            <Link href="/gujarati" className="hover:text-white transition-colors">
              ગુજરાતી
            </Link>
          </li>
          <li>
            <Link href="/marathi" className="hover:text-white transition-colors">
              मराठी
            </Link>
          </li>
          <li>
            <Link href="/punjabi" className="hover:text-white transition-colors">
              ਪੰਜਾਬੀ
            </Link>
          </li>
          <li>
            <Link href="/odia" className="hover:text-white transition-colors">
              ଓଡ଼ିଆ
            </Link>
          </li>
          <li>
            <Link href="/urdu" className="hover:text-white transition-colors">
              اردو
            </Link>
          </li>
          <li>
            <Link href="/sanskrit" className="hover:text-white transition-colors">
              संस्कृत
            </Link>
          </li>
        </ul>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} a.cmpny. All rights reserved.</p>
        <p>
          <Link href="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>{" "}
          |{" "}
          <Link href="/terms-of-service" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
        </p>
      </div>
    </footer>
  );
}
