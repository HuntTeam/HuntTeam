"use client";

import { useEffect, useRef, useState } from "react";
import Images from "../Elements/Image";
import style from "./While.module.css";

const lockScroll = () => {
  document.body.style.overflowY = "hidden";
};

const unlockScroll = () => {
  document.body.style.overflowY = "";
};

export default function While() {
  const [active, setActive] = useState(0);
  const containerRef = useRef(null);
  const touchStartY = useRef(null);
  const isLocked = useRef(false);

  const list = [
    {
      title: (
        <>
          качественный
          <br />
          брифинг
        </>
      ),
      img: "coin.png",
      description: "Перенесем ваши мысли в качественное ТЗ",
    },
    {
      title: (
        <>
          Дизайн с <br />
          характером
        </>
      ),
      img: "spider.png",
      description: "создадим стиль, который запомнится",
    },
    {
      title: (
        <>
          Чистый код и <br />
          адаптив
        </>
      ),
      img: "laptop.png",
      description: "ваш сайт будет быстрым на любом устройстве",
    },
    {
      title: (
        <>
          Запуск и<br />
          настройка
        </>
      ),
      img: "color.png",
      description: "поможем с доменом, хостингом и базовым SEO",
    },
    {
      title: (
        <>
          ПОСТ
          <br />
          Поддержка
        </>
      ),
      img: "cheel.png",
      description: "Будем поддерживать ваш сайт после публикации",
    },
  ];

  // Блокируем скролл, когда секция в фокусе
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            if (!isLocked.current) {
              lockScroll();
              isLocked.current = true;
            }
          }
        });
      },
      { root: null, threshold: 0.5 }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      unlockScroll();
      isLocked.current = false;
    };
  }, []);

  const goNext = () => {
    if (active < list.length - 1) {
      setActive((prev) => prev + 1);
    } else {
      unlockScroll();
      isLocked.current = false;
    }
  };

  const goPrev = () => {
    if (active > 0) {
      setActive((prev) => prev - 1);
    } else {
      unlockScroll();
      isLocked.current = false;
    }
  };

  // Десктоп: колесо мыши
  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY > 0) goNext();
    else if (e.deltaY < 0) goPrev();
  };

  // Мобилка: тач
  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (touchStartY.current == null) return;

    const deltaY = touchStartY.current - e.touches[0].clientY;

    // Порог, чтобы не срабатывало на микро-движениях
    if (Math.abs(deltaY) < 40) return;

    e.preventDefault();

    if (deltaY > 0) goNext();
    else goPrev();

    // сбрасываем, чтобы не было серии срабатываний
    touchStartY.current = null;
  };

  const handleTouchEnd = () => {
    touchStartY.current = null;
  };

  return (
    <section
      className={style.whileSection}
      ref={containerRef}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className={style.container}>
        <div className={style.header}>
          <h2 className={style.title}>
            <span className={style.titleLine}>
              Полный цикл
              <br />
            </span>
            <span className={style.titleSubtitle}>
              — от ТЗ до поддержки
            </span>
          </h2>
        </div>

        <div className={style.imageWrapper}>
          <Images
            alt="Megafone"
            classname={style.imgItem}
            height={522}
            width={583}
            src={`/${list[active].img}`}
          />
          <div className={style.emptyDiv}>
            <span>{active + 1}</span>
            <span>|</span>
            <span>{list.length}</span>
          </div>
        </div>

        {list.map((item, index) => (
          <div
            key={index}
            data-index={index}
            className={`${style.step} ${
              active === index ? "" : style.none
            }`}
          >
            <div className={style.iconWrapper}>
              <Images
                alt="фц"
                classname={style.icon}
                height={35}
                width={35}
                src={`/miniicons/${index + 1}.svg`}
              />
            </div>
            <div className={style.textWrapper}>
              <h3 className={style.stepTitle}>{item.title}</h3>
              <p className={style.stepText}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}