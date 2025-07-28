import styles from "./Loader.module.css";

const Loader = () => {
  return (
    <div className="flex justify-center items-center w-full h-full min-h-[200px]">
      <div className={styles["three-body"]}>
        <div className={styles["three-body__dot"]}></div>
        <div className={styles["three-body__dot"]}></div>
        <div className={styles["three-body__dot"]}></div>
      </div>
    </div>
  );
};

export default Loader;
