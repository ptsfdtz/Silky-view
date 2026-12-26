import style from "./style.module.css";

export const Footer = () => {
  return (
    <footer className={style.footer}>
      <p>© {`${new Date().getFullYear()}`} PTSFDTZ</p>
    </footer>
  );
};
