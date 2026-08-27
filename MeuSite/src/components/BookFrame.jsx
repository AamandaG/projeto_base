import "../styles/frame.css";

export default function BookFrame({ children }) {
  return (
    <div className="frame-wrapper">
      <div className="book-frame">
        <div className="frame-content">
          <div className="frame-lace-corner frame-lace-top-left" />
          <div className="frame-lace-corner frame-lace-top-right" />
          <div className="frame-lace-corner frame-lace-bottom-left" />
          <div className="frame-lace-corner frame-lace-bottom-right" />
          {children}
        </div>
      </div>
    </div>
  );
}