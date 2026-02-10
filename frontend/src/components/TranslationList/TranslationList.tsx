import { useTranslationStore } from "../../store/useTranslationStore";
import "./TranslationList.css";

function TranslationList() {
  const { list } = useTranslationStore();

  return (
    <div className="list">
      {list.length === 0 ? (
        <p>
          No translations yet. Start recording to see your translations here!
        </p>
      ) : (
        list.map((item) => (
          <dl key={item.id} className="entry">
            <dt className="label">Translation:</dt>
            <dd className="translation">
              {item.translation || "Translating..."}
            </dd>
            <dt className="label">Original:</dt>
            <dd className="original">{item.original}</dd>
          </dl>
        ))
      )}
    </div>
  );
}

export default TranslationList;
