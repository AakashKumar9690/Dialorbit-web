import Link from "next/link";
import { FiChevronUp } from "react-icons/fi";
const BackToTop: React.FC = () => {
  return (
    <>
      <div id="back-to-top">
        <Link className="top" id="top" href="/">
          <FiChevronUp />
        </Link>
      </div>
    </>
  );
};

export default BackToTop;
