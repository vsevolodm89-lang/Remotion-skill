Сценарий 3 — анонс вебинара по Учёту 15: обложка 3 с + 5 причин (6 слайдов + при необходимости FIN).
Плашки: на обложке без плашки продукта; на слайдах с причинами — только «ПРИЧИНА» (без цифры в плашке).

Тема: 5 причин посетить вебинар; дальше — учёт имущества и ОС, встреча 22 апреля (Клеверенс и Виант).
Страница продукта (для согласования формулировок): https://www.cleverence.ru/ASSETS15/
Дата в тексте: 22 апреля. Участники: эксперты Клеверенса и Вианта.

Тексты слайдов: SLIDE-COPY.txt

Сборка в Remotion: E:\Cursor\APPS\Remotion
  npm run render:webinar-anons-ru-mini
  Принудительный трек в миксе (подстрока в имени .mp3 в SOUND на E:): в PowerShell перед рендером, например:
  $env:WEBINAR_ANONS_RU_MINI_MUSIC = 'The_Geometry_of_Certainty'; npm run render:webinar-anons-ru-mini
  Studio: remotion studio → композиция WebinarAnonsRuMiniFull
Исходники: src/WebinarAnonsRuMini/, серия WebinarAnonsRuMiniFull.tsx
Итог после npm run render:webinar-anons-ru-mini:
  E:\Cursor\APPS\Remotion\out\webinar-anons-ru-mini.mp4 — основная копия
  Копия рядом с текстами: webinar-anons-ru-mini.mp4 (в этой папке), обновляйте после рендера.

Ролик не появляется сам: его создаёт команда render выше.

Анонс Учёт 15: фон белый, акцент #331d27 (`webinarAnonsTheme.ts`). Заголовки слайдов — Inter Black, три строки одним начертанием, без курсива (`WebinarAnonsHeadline.tsx`). Логотип Cleverence RU,
Обложка: по центру квадрат с 5 и заголовок, без плашки и без «01/06» внизу. Нумерация 01/05…05/05 — со слайда с первой причиной; в красном квадрате 01…05; плашка на этих слайдах — «ПРИЧИНА». Слайд 01 (первая причина): 10 с, под абзацем — врезка видео (380 px, скругление как у номера). Имя файла по приоритету: video-1.mp4, затем video1.mp4, затем webinar-anons-slide01-embed.mp4 / slide01-embed.mp4. Звук в композиции отключён; длительность клипа не меньше 10 с.

Слайд 02 (вторая причина): под абзацем картинка maxresdefault.jpg (копируется в public как webinar-anons-reason02-maxresdefault.jpg).

Слайды 03 и 04: под абзацем скриншоты — Screenshot_2.png (третья причина) и Screenshot_3.png (четвёртая), sync копирует их в public Remotion.

Слайд 05 (последняя причина): под абзацем — Gemini_Generated_Image_iy3q22iy3q22iy3q.png → public как webinar-anons-slide05-gemini.png.

Перед npm run render:webinar-anons-ru-mini скрипт sync копирует видео и скриншоты из этой папки в public Remotion.

На обложке в ролике: дата и время (22 апреля 2026, 10:00 по МСК, онлайн). Перед публикацией добавить ссылку на регистрацию при необходимости — в последний слайд или FIN.
