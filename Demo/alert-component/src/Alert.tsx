import { useState } from "react";

type AlertProps = {
  type?: "information" | "warning";
  heading: string;
  children: React.ReactNode;
  closable?: boolean;
  onClose?: () => void;
};

function Alert({
  type = "information",
  heading,
  children,
  closable,
  onClose,
}: AlertProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return null;
  }

  const closeHandler = () => {
    setVisible(false);
    if (onClose) onClose();
  };

  return (
    <>
      <div className={"${styles.container} ${type}"}>
        <div className={"${styles.header}"}>
          <span className={"${styles.headerIcon}"}>
            {type == "warning" ? "⚠️" : "❌"}
          </span>
          <span className={"${styles.headerText}"}>{heading}</span>
        </div>
        {closable && (
          <button className={"${styles.closeButton}"} onClick={closeHandler}>
            Close
          </button>
        )}
        <div>{children}</div>
      </div>
    </>
  );
}

export default Alert;
