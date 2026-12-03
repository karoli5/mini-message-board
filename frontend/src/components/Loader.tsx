import "./Loader.css";
import icons from "@/assets/icons/icons.svg";

type LoaderProps = {
  text: string;
};

export default function Loader({ text }: LoaderProps) {
  return (
    <div className="loader">
      <svg className="loader__icon">
        <use href={`${icons}#loader`} />
      </svg>

      <p className="loader__text">{text}</p>
    </div>
  );
}
