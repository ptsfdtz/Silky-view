"use client";

import { useRef, useState } from "react";
import { useThemeContext } from "./AppContext";
import Backdrop from "./Backdrop";
import { effects, snippet, stylesFor, type Effect } from "./transition";
import styles from "./page.module.css";

const status = {
  checking: "正在检测浏览器支持",
  enabled: "当前浏览器支持过渡动画",
  reduced: "系统已开启减少动态效果，主题直接切换",
  unsupported: "浏览器不支持过渡动画，主题直接切换",
};

export default function Home() {
  const { theme, motion, switchTheme } = useThemeContext();
  const [effect, setEffect] = useState<Effect>("circle");
  const [duration, setDuration] = useState(600);
  const [notice, setNotice] = useState("");
  const code = useRef<HTMLTextAreaElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const target = theme === "dark" ? "浅色" : "深色";
  const example = snippet(effect, duration);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(example);
      setNotice("已复制，可保存为 .html 文件打开");
    } catch {
      if (details.current) details.current.open = true;
      code.current?.focus();
      code.current?.select();
      setNotice("自动复制不可用，请手动复制选中的代码");
    }
  };

  return (
    <main className={styles.main}>
      <style>{stylesFor(effect, duration)}</style>
      <p className={styles.kicker}>VIEW TRANSITION API</p>
      <h1>Silky View</h1>
      <p className={styles.intro}>选择过渡效果，点击风景中的任意位置，在白昼与夜晚之间切换。</p>
      <div className={styles.workspace}>
        <button type="button" className={styles.preview} aria-label={"预览，切换到" + target + "主题"}
          onClick={event => switchTheme(event.detail ? { x: event.clientX, y: event.clientY } : undefined)}>
          <Backdrop />
          <span className={styles.sceneLabel}>{theme === "dark" ? "月夜" : "晴昼"}</span>
          <span className={styles.action}>切换到{target} <span aria-hidden="true">↗</span></span>
        </button>
        <section className={styles.controls} aria-label="过渡设置">
          <div className={styles.row}>
            <h2>过渡设置</h2>
            <button type="button" className={styles.reset} onClick={() => {
              setEffect("circle");
              setDuration(600);
              setNotice("");
            }}>重置</button>
          </div>
          <fieldset className={styles.choices}>
            <legend>动画效果</legend>
            {effects.map(({ id, name }) => (
              <button type="button" key={id} aria-pressed={id === effect}
                onClick={() => { setEffect(id); setNotice(""); }}>
                <span className={styles[id]} aria-hidden="true" />
                {name}
              </button>
            ))}
          </fieldset>
          <label className={styles.timing}>
            <span className={styles.row}>
              过渡时长 <output>{duration} ms</output>
            </span>
            <input type="range" min="200" max="1200" step="50" value={duration} aria-label="过渡时长"
              aria-valuetext={duration + " 毫秒"}
              onChange={event => { setDuration(event.currentTarget.valueAsNumber); setNotice(""); }} />
          </label>
          <p className={styles.status} role="status" data-active={motion === "enabled"}>{status[motion]}</p>
        </section>
      </div>
      <section className={styles.export} aria-label="示例代码">
        <details ref={details}>
          <summary>查看 HTML 示例</summary>
          <textarea ref={code} aria-label="HTML 示例源码" value={example} rows={14} spellCheck={false} readOnly/>
        </details>
        <button type="button" className={styles.copy} onClick={copy}>复制代码</button>
        <p aria-live="polite">{notice}</p>
      </section>
    </main>
  );
}
