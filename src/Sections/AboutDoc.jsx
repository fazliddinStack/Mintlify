import { BookOpen } from "lucide-react";
import top1 from "../assets/top1.png";
import top2 from "../assets/top2.png";
import bottom1 from "../assets/bottom1.png";
import bottom2 from "../assets/bottom2.png";
import bottom3 from "../assets/bottom3.png";

export default function AboutDoc() {
  return (
    <>
      <div className="AboutDoc">
        <div className="iconText">
          <BookOpen size={15} />
          <span>The modern standard</span>
        </div>

        <h1>Beautiful documentation that converts users</h1>
        <p>A platform you can rely on to reach your audience</p>

        <div className="AboutDoc-grid">
          <div className="top1">
            <div className="img-wrapper">
              <img src={top1} alt="" />
            </div>
            <p>Gorgeous out of the box</p>
            <p>
              Opinionated when you're lazy, but infinitely flexible when you
              need it to be
            </p>
          </div>

          <div className="top2">
            <div className="img-wrapper">
              <img src={top2} alt="" />
            </div>
            <p>Developer forward</p>
            <p>
              Content is powered by markdown and lives alongside your codebase
            </p>
          </div>

          <div className="bottom1">
            <div className="img-wrapper">
              <img src={bottom1} alt="" />
            </div>
            <p>Built for performance</p>
            <p>
              Meticulously designed and optimized for a <br /> great user experience
            </p>
          </div>

          <div className="bottom2">
            <div className="img-wrapper">
              <img src={bottom2} alt="" />
            </div>
            <p>Conversion as a priority</p>
            <p>Crafted for more user engagement and conversions</p>
          </div>

          <div className="bottom3">
            <div className="img-wrapper">
              <img src={bottom3} alt="" />
            </div>
            <p>Effortlessly maintained</p>
            <p>Designed to make updating documentation easy</p>
          </div>
        </div>
      </div>
    </>
  );
}
